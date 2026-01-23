import { io, Socket } from "socket.io-client";
import { SOCKET_URL } from "@/constants/core";

export function createSocket(namespace: string): Socket {
  return io(`${SOCKET_URL}/${namespace}`, {
    autoConnect: false,
    transports: ["websocket"],
  });
}
