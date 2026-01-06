import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { PayloadAction } from "@reduxjs/toolkit";

type OpenLoginModalType = {
  isOpen: boolean;
  btnType: "login" | "register";
};

export interface AuthState {
  isLogin: boolean;
  openLoginModal: OpenLoginModalType;
}

const initialState: AuthState = {
  isLogin: false,
  openLoginModal: {
    isOpen: false,
    btnType: "login",
  },
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state) => {
      state.isLogin = true;
    },
    logout: (state) => {
      state.isLogin = false;
    },
    handleOpenLoginModal: (
      state,
      action: PayloadAction<"login" | "register">
    ) => {
      state.openLoginModal.isOpen = true;
      state.openLoginModal.btnType = action.payload;
    },

    handleCloseLoginModal: (state) => {
      state.openLoginModal.isOpen = false;
    },
    // incrementByAmount: (state, action: PayloadAction<number>) => {
    //   state.value += action.payload;
    // },
  },
});

// Action creators are generated for each case reducer function
export const { handleOpenLoginModal, handleCloseLoginModal, login, logout } =
  authSlice.actions;

export default authSlice.reducer;
