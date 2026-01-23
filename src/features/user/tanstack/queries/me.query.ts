// features/auth/hooks/useMeQuery.ts
import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getMe } from "../../api/user.api";
import { userQueryKey } from "../query-keys";
import { User } from "../../types/user.type";
// import type { User } from "@/types/user";

export function useMeQuery<TSelected = User>(
  options?: Omit<
    UseQueryOptions<User, Error, TSelected>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery<User, Error, TSelected>({
    queryKey: userQueryKey.me,
    queryFn: async () => {
      const { data, status, message } = await getMe();
      if (status === "error" || !data) {
        throw new Error(message);
      }
      return data;
    },
    ...options,
  });
}
