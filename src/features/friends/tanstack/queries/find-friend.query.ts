import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { getListFriendApi } from "../../api/friend.api";
import { friendQueryKey } from "../query-keys";
import { friendConfig } from "../../constant/config";
import { InfiniteResponse } from "@/types/response-api.type";

export const useFindFriendQuery = () => {
  const limit = friendConfig.LIST_FRIEND_LIMIT;

  return useInfiniteQuery<
    InfiniteResponse<any>,
    Error,
    InfiniteData<any>,
    ReturnType<typeof friendQueryKey.list>,
    string | null
  >({
    queryKey: friendQueryKey.list({ limit }),

    initialPageParam: null as string | null,

    queryFn: async ({ pageParam }) => {
      // console.log('pageParam', pageParam);

      const resp = await getListFriendApi({
        limit,
        cursor: pageParam ?? undefined,
      });
      const { data, status, message } = resp;
      if (status === "error" || !data) {
        throw new Error(message);
      }

      return resp;
    },

    getNextPageParam: (lastPage: any) => lastPage.meta?.nextCursor ?? undefined,
    // cache
    staleTime: 1000 * 60 * 5, // 5 phút không coi là stale
    gcTime: 1000 * 60 * 10, // giữ cache 10 phút (React Query v5)
    refetchOnWindowFocus: false, // đổi tab browser không refetch
    refetchOnMount: false, // remount component không refetchz
  });
};
