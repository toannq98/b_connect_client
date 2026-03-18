import { useQuery } from "@tanstack/react-query";
import { requestFriendCountApi } from "../../api/friend.api";
import { friendQueryKey } from "../query-keys";

export const useCountFriendReqeustQuery = () => {
  return useQuery({
    queryKey: friendQueryKey.requestCount(),

    queryFn: async () => {
      const { data, status, message } = await requestFriendCountApi();

      // console.log("requestFriendCountApi", data);
      if (status === "error" || !data) {
        throw new Error(message);
      }

      return data.count;
    },

    // cache
    // staleTime: 1000 * 60 * 5, // 5 phút không coi là stale
    // gcTime: 1000 * 60 * 10, // giữ cache 10 phút (React Query v5)
    // refetchOnWindowFocus: false, // đổi tab browser không refetch
    // refetchOnMount: false, // remount component không refetch
  });
};
