import {
  useMutation,
  useQueryClient,
  InfiniteData,
} from "@tanstack/react-query";
import { acceptFriendApi } from "../../api/friend.api";
import { AcceptFriendApiBody } from "../../types/friend-api.types";
import { friendQueryKey } from "../queries/query-keys";
import { InfiniteResponse } from "@/types/response-api.type";
import { friendConfig } from "../../constant/config";

export const useAcceptFriend = () => {
  const queryClient = useQueryClient();
  const limit = friendConfig.LIST_REQUEST_FRIEND_LIMIT;
  const requestListKey = friendQueryKey.requestList({ limit });
  const requestListsKey = friendQueryKey.requestLists();

  return useMutation({
    mutationFn: async ({ senderId }: AcceptFriendApiBody) => {
      const { data, status, message } = await acceptFriendApi({ senderId });

      if (status === "error" || !data) {
        throw new Error(message);
      }

      return data;
    },

    // 🟢 OPTIMISTIC UPDATE
    onMutate: async ({ senderId }) => {
      await queryClient.cancelQueries({
        queryKey: requestListsKey,
      });
      const previousRequestData =
        queryClient.getQueryData<InfiniteData<InfiniteResponse<any>>>(
          requestListKey,
        );

      // 🔄 UPDATE STATUS → ACCEPTED
      queryClient.setQueryData<InfiniteData<InfiniteResponse<any>>>(
        requestListKey,
        (old) => {
          if (!old) return old;

          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: page.data.map((item: any) => {
                // console.log("item in cache", item);
                return item.user.id === senderId
                  ? { ...item, status: "ACCEPTED" }
                  : item;
              }),
            })),
          };
        },
      );

      return { previousRequestData };
    },

    // 🔴 ROLLBACK nếu lỗi
    onError: (_err, _vars, ctx) => {
      if (ctx?.previousRequestData) {
        queryClient.setQueryData(requestListKey, ctx.previousRequestData);
      }
    },

    // // 🟡 ADD SANG FRIEND LIST
    onSuccess: (newFriend) => {
      const friendListKey = friendQueryKey.list({
        limit: friendConfig.LIST_FRIEND_LIMIT,
      });
      const requestKey = friendQueryKey.requestCount();
      queryClient.setQueryData<InfiniteData<any>>(friendListKey, (old) => {
        if (!old) return old;

        return {
          ...old,
          pages: [
            {
              ...old.pages[0],
              data: [newFriend, ...old.pages[0].data],
            },
            ...old.pages.slice(1),
          ],
        };
      });
      queryClient.invalidateQueries({ queryKey: requestKey });
    },
  });
};
