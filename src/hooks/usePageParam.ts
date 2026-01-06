import { useSearchParams, useNavigate } from "react-router-dom";
import React from "react";

export function usePageParam(defaultPage = 1) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const page = Number(searchParams.get("page")) || defaultPage;

  const setPage = React.useCallback(
    (newPage: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", newPage.toString());
      navigate({ search: params.toString() });
    },
    [navigate, searchParams]
  );

  return { page, setPage };
}
