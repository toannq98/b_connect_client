import axiosClient from "@/lib/axios";
import USER_API_ENDPOINT from "../constants/endpoint";
import { User } from "../types/user.type";

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  avatar?: string;
  gender?: 0 | 1;
  level?: number;
  shoeType?: string;
  racketType?: string;
}

export const getMe = () => {
  return axiosClient.get<User>(`${USER_API_ENDPOINT.ME}`);
};

export const getProfile = (username: string) => {
  return axiosClient.get<User>(`${USER_API_ENDPOINT.PROFILE}/${username}`);
};

export const uploadAvatarApi = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  return axiosClient.post<{ publicId: string; url: string }>(
    `${USER_API_ENDPOINT.UPLOAD_AVATAR}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};

export const updateProfileApi = (data: UpdateProfilePayload) => {
  return axiosClient.patch(`${USER_API_ENDPOINT.ME}`, data);
};
