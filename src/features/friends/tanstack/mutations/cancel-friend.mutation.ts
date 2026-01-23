import { userQueryKey } from "@/features/user/tanstack/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelFriendApi } from "../../api/friend.api";
import { CancelFriendMutationPayload } from "../../types/friend-api.types";

export const useCancelFriend = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CancelFriendMutationPayload) => {
      const { receiverId } = payload;
      const { data, status, message } = await cancelFriendApi({ receiverId });
      if (status === "error" || data === null) throw new Error(message);
      console.log({ useCancelFriend: data });
      return data;
    },
    onSuccess: (_data, variables) => {
      console.log("variables", variables);
      queryClient.invalidateQueries({
        queryKey: userQueryKey.profile(variables.username),
      });
    },
  });
};
