import { InfiniteResponse } from "@/types/response-api.type";
import {
  InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { unfriendApi } from "../../api/friend.api";
import { friendConfig } from "../../constant/config";
import {
  UnfriendApiBody
} from "../../types/friend-api.types";
import { friendQueryKey } from "../queries/query-keys";

export const useUnfriend = () => {
  const queryClient = useQueryClient();
  const limit = friendConfig.LIST_REQUEST_FRIEND_LIMIT;
  const listKey = friendQueryKey.list({ limit });
  const listsKey = friendQueryKey.lists();

  return useMutation({
    mutationFn: async ({ friendId }: UnfriendApiBody) => {
      const { data, status, message } = await unfriendApi({ friendId });

      if (status === "error" || !data) {
        throw new Error(message);
      }

      return data;
    },

    // 🟢 OPTIMISTIC UPDATE
    onMutate: async ({ friendId }) => {
      await queryClient.cancelQueries({
        queryKey: listsKey,
      });
      const previousRequestData =
        queryClient.getQueryData<InfiniteData<InfiniteResponse<any>>>(listKey);

      // 🔄 UPDATE STATUS → ACCEPTED
      queryClient.setQueryData<InfiniteData<InfiniteResponse<any>>>(
        listKey,
        (old) => {
          if (!old) return old;

          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              data: page.data.map((item: any) => {
                // console.log("item in cache", item);
                return item.id === friendId
                  ? { ...item, relationship_status: "NONE" }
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
        queryClient.setQueryData(listKey, ctx.previousRequestData);
      }
    },

    // // 🟡 ADD SANG FRIEND LIST
    // onSuccess: (newFriend) => {
    //   const friendListKey = friendQueryKey.list({
    //     limit: friendConfig.LIST_FRIEND_LIMIT,
    //   });
    //   queryClient.setQueryData<InfiniteData<any>>(friendListKey, (old) => {
    //     if (!old) return old;

    //     return {
    //       ...old,
    //       pages: [
    //         {
    //           ...old.pages[0],
    //           data: [newFriend, ...old.pages[0].data],
    //         },
    //         ...old.pages.slice(1),
    //       ],
    //     };
    //   });
    // },
  });
};
