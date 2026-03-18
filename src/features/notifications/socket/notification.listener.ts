// import queryClient from "@/lib/tanstack/query-client";
import { notificationSocket } from "./notification.socket";
import { socketLog, socketWarn } from "@/lib/logger/socket.logger";
import { friendQueryKey } from "@/features/friends/tanstack/query-keys";
import queryClient from "@/lib/tanstack/query-client";
import { notificationQueryKey } from "../tanstack/query-keys";
import { friendConfig } from "@/features/friends/constant/config";
// import { useQueryClient } from "@tanstack/react-query";

let registered = false;

export function registerNotificationSocket() {
  // console.log("vao day", notificationSocket);

  if (registered) return;
  // console.log("vao dayss");
  registered = true;

  notificationSocket.on("connect", () => {
    // console.log("vao daysssssssssssssssssssssssss");
    socketLog("notification", "connected", notificationSocket.id);
  });

  notificationSocket.on("disconnect", (reason) => {
    socketWarn("notification", "disconnected", reason);
  });

  notificationSocket.on("connect_error", (e) => {
    console.error("❌ connect_error", e.message);
  });

  notificationSocket.onAny((event, payload) => {
    console.log("📥 IN", event, payload);
  });

  notificationSocket.onAnyOutgoing((event, payload) => {
    console.log("📤 OUT", event, payload);
  });

  notificationSocket.on("notification:new", (payload) => {
    // socketLog("notification", "friend:request");
    console.log("notification:new", payload);
    if (payload) {
      const { type } = payload;

      if (type === "FRIEND_REQUEST") {
        queryClient.invalidateQueries({
          queryKey: friendQueryKey.requestCount(),
        });
        queryClient.invalidateQueries({
          queryKey: friendQueryKey.requestList({
            limit: friendConfig.LIST_REQUEST_FRIEND_LIMIT,
          }),
        });
      }
    }

    queryClient.invalidateQueries({
      queryKey: notificationQueryKey.unreadCount(),
    });
    queryClient.invalidateQueries({
      queryKey: notificationQueryKey.lists(),
    });
  });

  //   notificationSocket.on("friend:accepted", () => {
  //     socketLog("notification", "friend:accepted");
  //     queryClient.invalidateQueries(friendQueryKey.list({}));
  //   });
}
