"use client";

import { useInView } from "react-intersection-observer";
import LoadingSpinner from "./Icons/LoadingSpinner";

type InfiniteListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey: (item: T) => React.Key;

  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => void;

  emptyText?: string;
  endText?: string;
};

export function InfiniteList<T>({
  items,
  renderItem,
  getKey,
  hasMore,
  isLoading,
  onLoadMore,
  emptyText = "Không có dữ liệu",
  endText = "Đã tải hết 👋",
}: InfiniteListProps<T>) {
  const { ref, inView } = useInView({
    rootMargin: "200px",
  });

  // trigger load thêm
  if (inView && hasMore && !isLoading) {
    onLoadMore();
  }

  return (
    <div>
      {items.map((item, index) => (
        <div key={getKey(item)}>{renderItem(item, index)}</div>
      ))}

      {isLoading && (
        <div className="py-4">
          <LoadingSpinner fullscreen={false} />
        </div>
      )}

      {!isLoading && items.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-2">{emptyText}</p>
      )}

      {!hasMore && items.length > 0 && (
        <p className="text-center text-sm text-muted-foreground py-2">{endText}</p>
      )}

      {hasMore && <div ref={ref} />}
    </div>
  );
}
