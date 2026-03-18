import { ACCESS_TOKEN, REFRESH_TOKEN } from "@/constants/core";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

export const tokenService = {
  setToken(accessToken: string, refreshToken?: string) {
    Cookies.set(ACCESS_TOKEN, accessToken, { expires: 1, sameSite: "Lax" });
    if (refreshToken)
      Cookies.set(REFRESH_TOKEN, refreshToken, {
        expires: 7,
        sameSite: "Lax",
      });
  },
  getAccessToken: () => Cookies.get(ACCESS_TOKEN),
  getRefreshToken: () => Cookies.get(REFRESH_TOKEN),
  removeToken: () => {
    Cookies.remove(ACCESS_TOKEN);
    Cookies.remove(REFRESH_TOKEN);
  },
  deCodeToken: (token: string) => jwtDecode<any>(token),
};
