import { io } from "socket.io-client";

let socket;

export function getSocket() {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });
  }
  return socket;
}
