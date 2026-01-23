import { notificationSocket } from "./notification.socket";
import { socketLog, socketWarn } from "@/lib/logger/socket.logger";

let registered = false;

export function registerNotificationSocket() {
  console.log("vao day", notificationSocket);

  if (registered) return;
  console.log("vao dayss");
  registered = true;

  notificationSocket.on("connect", () => {
    console.log("vao daysssssssssssssssssssssssss");
    socketLog("notification", "connected", notificationSocket.id);
  });

  notificationSocket.on("disconnect", (reason) => {
    socketWarn("notification", "disconnected", reason);
  });

  notificationSocket.on("connect_error", (e) => {
    console.error("❌ connect_error", e.message);
  });

  //   notificationSocket.on("friend:request", () => {
  //     socketLog("notification", "friend:request");
  //     queryClient.invalidateQueries(friendQueryKey.requestLists());
  //   });

  //   notificationSocket.on("friend:accepted", () => {
  //     socketLog("notification", "friend:accepted");
  //     queryClient.invalidateQueries(friendQueryKey.list({}));
  //   });
}
