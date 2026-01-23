import { chatSocket } from "@/features/chat/socket/chat.socket";
import { registerChatSocket } from "@/features/chat/socket/chat.listener";
import { notificationSocket } from "@/features/notifications/socket/notification.socket";
import { registerNotificationSocket } from "@/features/notifications/socket/notification.listener";

let cachedToken: string | null = null;

/* ---------- NOTIFICATION ---------- */

export function connectNotificationSocket(token: string) {
  if (notificationSocket.connected) return;

  cachedToken = token;
  notificationSocket.auth = { token };

  registerNotificationSocket();
  notificationSocket.connect();
}

export function disconnectNotificationSocket() {
  notificationSocket.disconnect();
}

/* ---------- CHAT (LAZY) ---------- */

export function connectChatSocket() {
  if (!cachedToken) return;
  if (chatSocket.connected) return;

  chatSocket.auth = { token: cachedToken };
  registerChatSocket();
  chatSocket.connect();
}

export function disconnectChatSocket() {
  chatSocket.disconnect();
}
