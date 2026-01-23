export const friendQueryKey = {
  all: ["friends"] as const,

  // /api/friends
  lists: () => [...friendQueryKey.all, "list"] as const,

  list: (params: { limit?: number } = {}) =>
    [...friendQueryKey.lists(), params] as const,

  // /api/friends/requests
  requestLists: () => [...friendQueryKey.all, "requests"] as const,

  requestList: (params: { limit?: number } = {}) =>
    [...friendQueryKey.requestLists(), params] as const,

  requestCount: () => [...friendQueryKey.all, "request-count"] as const,
};
