// Base response – dùng CHUNG cho AxiosClient
export interface ApiResponse<T> {
  status: 'success' | 'error';
  statusCode: number;
  message: string;
  data: T;
  meta?: unknown; // 🔑 để mở rộng cho pagination / infinite
}

// Pagination
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export type PaginatedResponse<T> = ApiResponse<T> & {
  meta: PaginationMeta;
};

// Infinite
export interface InfiniteMeta {
  nextCursor: string | null;
  hasMore: boolean;
}

export type InfiniteResponse<T> = ApiResponse<T> & {
  meta: InfiniteMeta;
};
