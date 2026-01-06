import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore, createTransform } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "@/features/auth/slice/auth-slice";
import globalReducer from "@/store/global-slice";

// ✅ chỉ lưu trường isLogin trong auth
const authTransform = createTransform(
  // lưu (outbound) - chỉ lưu phần cần
  (state: any) => ({
    isLogin: state.isLogin,
  }),
  // lấy ra (inbound) - khôi phục lại state khi load
  (state: any) => ({
    ...state,
    openLoginModal: { isOpen: false, btnType: "login" }, // reset modal về default
  }),
  { whitelist: ["auth"] }
);

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
  transforms: [authTransform],
};

const rootReducer: any = combineReducers({
  auth: authReducer,
  global: globalReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // redux-persist cần tắt check này
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
