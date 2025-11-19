import { useEffect } from "react";
import type { SocketResponse } from "~/types";

export function useWebSocket(
  url: string,
  onMessage: (response: SocketResponse) => void
) {
  useEffect(() => {
    const socket = new WebSocket(url);

    socket.addEventListener("message", (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    });

    return () => {
      socket.close();
    };
  }, [url, onMessage]);
}
