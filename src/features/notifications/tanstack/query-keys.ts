export const notificationQueryKey = {
  all: ["notifications"] as const,

  // /api/friends
  lists: () => [...notificationQueryKey.all, "list"] as const,

  list: (params: { limit?: number } = {}) =>
    [...notificationQueryKey.lists(), params] as const,

  unreadCount: () => [...notificationQueryKey.all, "unread-count"] as const,
};
