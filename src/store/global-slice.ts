import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { PayloadAction } from "@reduxjs/toolkit";

export interface GlobalState {
  isLoading: boolean;
  toast: {
    open: boolean;
    title?: string;
    description: string;
    status?: "success" | "error" | "warning";
  };
}

const initialState: GlobalState = {
  isLoading: false,
  toast: {
    open: false,
    title: "",
    description: "",
  },
};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    showToast: (
      state,
      action: PayloadAction<{
        title?: string;
        description: string;
        status?: "success" | "error" | "warning";
      }>
    ) => {
      state.toast.open = true;
      state.toast.title = action.payload.title;
      state.toast.description = action.payload.description;
      state.toast.status = action.payload.status;
    },
    hideToast: (state) => {
      state.toast.open = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setLoading, showToast, hideToast } = globalSlice.actions;

export default globalSlice.reducer;
