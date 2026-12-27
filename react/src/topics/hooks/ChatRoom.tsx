import { useEffect, useEffectEvent } from "react";

export type ChatRoomProps = {
  roomId: string;
  theme: string;
  onLog: (message: string) => void;
};

export function ChatRoomWithoutEvent({ roomId, theme, onLog }: ChatRoomProps) {
  useEffect(() => {
    onLog(`「${roomId}」に接続した（テーマ: ${theme}）`);
    return () => onLog(`「${roomId}」から切断した`);
  }, [roomId, theme, onLog]);

  return null;
}

export function ChatRoomWithEvent({ roomId, theme, onLog }: ChatRoomProps) {
  const onConnected = useEffectEvent(() => {
    onLog(`「${roomId}」に接続した（テーマ: ${theme}）`);
  });

  useEffect(() => {
    onConnected();
    return () => onLog(`「${roomId}」から切断した`);
  }, [roomId, onLog]);

  return null;
}
