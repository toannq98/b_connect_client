import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";

import { InfiniteResponse } from "@/types/response-api.type";
import { notificationConfig } from "../../constant/config";
import { notificationQueryKey } from "../query-keys";
import { getListNotificationApi } from "../../api/notification.api";

export const useFindNotificationQuery = () => {
  const limit = notificationConfig.LIST_NOTIFICATION_LIMIT;

  return useInfiniteQuery<
    InfiniteResponse<any>,
    Error,
    InfiniteData<any>,
    ReturnType<typeof notificationQueryKey.list>,
    string | null
  >({
    queryKey: notificationQueryKey.list({ limit }),

    initialPageParam: null as string | null,

    queryFn: async ({ pageParam }) => {
      // console.log('pageParam', pageParam);

      const resp = await getListNotificationApi({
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
    // staleTime: 1000 * 60 * 5, // 5 phút không coi là stale
    // gcTime: 1000 * 60 * 10, // giữ cache 10 phút (React Query v5)
    // refetchOnWindowFocus: false, // đổi tab browser không refetch
    // refetchOnMount: false, // remount component không refetch
  });
};
