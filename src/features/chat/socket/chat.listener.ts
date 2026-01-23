import { chatSocket } from "./chat.socket";
import { socketLog } from "@/lib/logger/socket.logger";

let registered = false;

export function registerChatSocket() {
  if (registered) return;
  registered = true;

  chatSocket.on("connect", () => {
    socketLog("chat", "connected", chatSocket.id);
  });

  chatSocket.on("message:new", (message) => {
    socketLog("chat", "message:new", message);
  });

  chatSocket.on("typing", (data) => {
    socketLog("chat", "typing", data);
  });
}
