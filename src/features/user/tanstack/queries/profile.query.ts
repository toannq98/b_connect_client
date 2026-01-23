// features/auth/hooks/useMeQuery.ts
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../api/user.api";
import { userQueryKey } from "../query-keys";

export const useProfileQuery = (username: string) => {
  return useQuery({
    queryKey: userQueryKey.profile(username),
    queryFn: async () => {
      const { data, status, message } = await getProfile(username);
      if (status === "error" || data === null) throw new Error(message);
      console.log({ profileInfo: data });
      return data;
    },
  });
};
