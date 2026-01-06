import { API_URL } from "@/constants/core";
import AUTH_API from "@/features/auth/constants/endpoint";
import authService from "@/features/auth/services/auth-service";
import { tokenService } from "@/features/auth/services/token-service";
import type { RefreshTokenResponse } from "@/features/auth/types/auth-types";
import type { ApiResponse } from "@/types/api-type";
import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import axios from "axios";
import Cookies from "js-cookie";

export const refreshToken = async (): Promise<string> => {
  const accessToken = tokenService.getAccessToken();
  const refreshToken = tokenService.getRefreshToken();
  const { data } = await axios.post<ApiResponse<RefreshTokenResponse>>(
    `${API_URL}${AUTH_API.REFRESH_TOKEN}`,
    { accessToken, refreshToken },
    { withCredentials: true }
  );

  const newAccessToken = data.data.accessToken;
  const newRefreshToken = data.data.refreshToken;
  tokenService.setToken(newAccessToken, newRefreshToken);

  return newAccessToken;
};

class AxiosClient {
  private instance: AxiosInstance;
  private isRefreshing = false;
  private refreshSubscribers: ((token: string) => void)[] = [];

  constructor(baseURL: string) {
    this.instance = axios.create({
      baseURL,
      withCredentials: true,
      headers: { "Content-Type": "application/json" },
    });

    // 🔒 Interceptors
    this.instance.interceptors.request.use(this.handleRequest);
    this.instance.interceptors.response.use(
      (response) => response,
      this.handleError
    );
  }

  // 🧩 Thêm token vào request
  private handleRequest = (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get("access_token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  };

  // 🧠 Xử lý lỗi 403 → refresh token, 401 → logout
  private handleError = async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 403 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (this.isRefreshing) {
        return new Promise((resolve) => {
          this.subscribeTokenRefresh((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(this.instance(originalRequest));
          });
        });
      }

      this.isRefreshing = true;

      try {
        const newToken = await refreshToken();
        this.onRefreshed(newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return this.instance(originalRequest);
      } catch (refreshError) {
        authService.logout();
        return Promise.reject(refreshError);
      } finally {
        this.isRefreshing = false;
      }
    }

    if (error.response?.status === 401) {
      authService.logout();
    }

    return Promise.reject(error);
  };

  private subscribeTokenRefresh(cb: (token: string) => void) {
    this.refreshSubscribers.push(cb);
  }

  private onRefreshed(token: string) {
    this.refreshSubscribers.forEach((cb) => cb(token));
    this.refreshSubscribers = [];
  }

  // GET
  async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const res = await this.instance.get<ApiResponse<T>>(url, config);
    return res.data;
  }

  // POST
  async post<T>(
    url: string,
    body?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const res = await this.instance.post<ApiResponse<T>>(url, body, config);
    return res.data;
  }

  // PUT
  async put<T>(
    url: string,
    body?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const res = await this.instance.put<ApiResponse<T>>(url, body, config);
    return res.data;
  }

  // DELETE
  async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const res = await this.instance.delete<ApiResponse<T>>(url, config);
    return res.data;
  }
}

// 👇 Export instance dùng chung
const axiosClient = new AxiosClient(API_URL);
export default axiosClient;
