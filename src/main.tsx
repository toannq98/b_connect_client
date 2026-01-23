// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import "./constants/core";

import { RouterProvider } from "react-router/dom";
import { router } from "./router";
import { store } from "./store/store";
import "./i18n";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./lib/tanstack/query-client";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>

    {/* 🔥 React Query Devtools */}
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>,

  // </StrictMode>,
);
