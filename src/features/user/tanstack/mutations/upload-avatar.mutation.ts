import { useMutation } from "@tanstack/react-query";
import { uploadAvatarApi } from "../../api/user.api";

export const useUploadAvatarMutation = () => {
  return useMutation({
    mutationFn: async (file: File) => {
      const { data, status, message } = await uploadAvatarApi(file);
      if (status === "error" || data === null) throw new Error(message);
      // await wait(5000);
      console.log({ useUploadAvatarMutation: data });
      return data;
    },
  });
};
