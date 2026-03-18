// useUnreadCount.ts
import { useQuery } from "@tanstack/react-query";
import { getNotificationUnReadCountApi } from "../../api/notification.api";
import { notificationQueryKey } from "../query-keys";

export function useUnreadCount() {
  return useQuery({
    queryKey: notificationQueryKey.unreadCount(),
    queryFn: async () => {
      const { data, status, message } = await getNotificationUnReadCountApi();
      if (status === "error" || data === null) throw new Error(message);
      return data.count;
    },
  });
}
