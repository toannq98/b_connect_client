import { API_URL } from "@/constants/core";
import axiosClient from "@/lib/axios";
import AUTH_API from "../constants/endpoint";
import { tokenService } from "./token-service";
import type { RefreshTokenPayload } from "../types/auth-types";
import type { ApiResponse } from "@/types/api-type";
import { store } from "@/store/store";
import { logout } from "../slice/auth-slice";

const authService = {
  loginGoogle: async () => {
    return (window.location.href = `${API_URL}${AUTH_API.GOOGLE_LOGIN}`);
  },
  logout: () => {
    tokenService.removeToken();
    store.dispatch(logout());
  },
  getMe: async () => {
    return axiosClient.get<ApiResponse<any>>(AUTH_API.ME);
  },
  refreshToken: async (data: RefreshTokenPayload) => {
    return axiosClient.post<ApiResponse<any>>(AUTH_API.ME, data);
  },
};

export default authService;
