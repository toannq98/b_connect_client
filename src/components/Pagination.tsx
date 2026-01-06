"use client";

import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSearchParams, useNavigate } from "react-router-dom";

interface HwPaginationProps {
  total: number;
  pageSize?: number;
}

export function HwPagination({ total, pageSize = 5 }: HwPaginationProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const currentPage = Number(searchParams.get("page")) || 1;

  const updatePage = React.useCallback(
    (newPage: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", newPage.toString());
      navigate({ search: params.toString() });
    },
    [searchParams, navigate]
  );

  // 👉 Khi chưa có ?page thì tự set = 1
  // React.useEffect(() => {
  //   if (!searchParams.get("page")) updatePage(1);
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  const handlePrev = () => currentPage > 1 && updatePage(currentPage - 1);
  const handleNext = () =>
    currentPage < totalPages && updatePage(currentPage + 1);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const showLeftEllipsis = currentPage > 4;
      const showRightEllipsis = currentPage < totalPages - 3;

      pages.push(1);
      if (showLeftEllipsis) pages.push("…");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (showRightEllipsis) pages.push("…");
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <Pagination>
      <PaginationContent className="flex items-center justify-center gap-2 flex-wrap">
        {/* Prev */}
        <PaginationItem>
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-lg border transition-all select-none",
              currentPage === 1
                ? "border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50"
                : "border-gray-200 hover:bg-gray-100 text-gray-700 cursor-pointer"
            )}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </PaginationItem>

        {/* Page numbers */}
        {pages.map((p, i) => (
          <PaginationItem key={i}>
            {p === "…" ? (
              <div className="w-9 h-9 flex items-center justify-center text-gray-400 select-none">
                …
              </div>
            ) : (
              <PaginationLink
                isActive={currentPage === p}
                onClick={() => updatePage(p as number)}
                className={cn(
                  "w-9 h-9 flex items-center justify-center rounded-lg border text-sm font-medium transition-all select-none",
                  currentPage === p
                    ? "bg-green-600 text-white border-green-600 shadow-sm cursor-default"
                    : "border-gray-200 hover:bg-gray-100 text-gray-700 cursor-pointer"
                )}
              >
                {p}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        {/* Next */}
        <PaginationItem>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={cn(
              "w-9 h-9 flex items-center justify-center rounded-lg border transition-all select-none",
              currentPage === totalPages
                ? "border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50"
                : "border-gray-200 hover:bg-gray-100 text-gray-700 cursor-pointer"
            )}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
