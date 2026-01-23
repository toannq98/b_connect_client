// features/user/tanstack/mutations/update-profile.mutation.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfileApi } from "../../api/user.api";
import { userQueryKey } from "../query-keys";

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileApi,
    onSuccess: () => {
      // refresh user info
      queryClient.invalidateQueries({
        queryKey: userQueryKey.me,
      });
    },
  });
};
