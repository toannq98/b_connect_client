import axiosClient from "@/lib/axios";
import type { ApiResponse } from "@/types/response-api.type";
import AUTH_API from "../constants/endpoint";

const userService = {
  getMe: async () => {
    return axiosClient.get<ApiResponse<any>>(AUTH_API.ME);
  },
};

export default userService;
