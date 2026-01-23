import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { getListRequestFriendApi } from "../../api/friend.api";
import { friendQueryKey } from "./query-keys";
import { InfiniteResponse } from "@/types/response-api.type";
import { friendConfig } from "../../constant/config";

export const useFindFriendReqeustQuery = () => {
  const limit = friendConfig.LIST_REQUEST_FRIEND_LIMIT;

  return useInfiniteQuery<
    InfiniteResponse<any>,
    Error,
    InfiniteData<any>,
    ReturnType<typeof friendQueryKey.requestList>,
    string | null
  >({
    queryKey: friendQueryKey.requestList({ limit }),

    initialPageParam: null as string | null,

    queryFn: async ({ pageParam }) => {
      const resp = await getListRequestFriendApi({
        limit,
        cursor: pageParam ?? undefined,
      });

      const { data, status, message } = resp;

      if (status === "error" || !data) {
        throw new Error(message);
      }
      console.log("useFindFriendReqeustQuery", data);

      return resp;
    },

    getNextPageParam: (lastPage) => lastPage.meta?.nextCursor ?? null,

    // cache
    staleTime: 1000 * 60 * 5, // 5 phút không coi là stale
    gcTime: 1000 * 60 * 10, // giữ cache 10 phút (React Query v5)
    refetchOnWindowFocus: false, // đổi tab browser không refetch
    refetchOnMount: false, // remount component không refetch
  });
};
