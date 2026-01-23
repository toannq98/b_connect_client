import { logout } from "@/features/auth/slice/auth-slice";
import { store } from "@/store/store";
import { tokenService } from "@/features/auth/services/token.service";

export const logoutUser = () => {
  tokenService.removeToken();
  store.dispatch(logout());
};
