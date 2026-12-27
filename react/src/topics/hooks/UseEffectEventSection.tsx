import { useCallback, useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { ChatRoomWithEvent, ChatRoomWithoutEvent } from "./ChatRoom";
import sourceCode from "./ChatRoom.tsx?raw";

type Log = { id: number; message: string };

export function UseEffectEventSection() {
  const [roomId, setRoomId] = useState("general");
  const [theme, setTheme] = useState("light");
  const [usesEvent, setUsesEvent] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);

  // 依存配列に入るので、描画のたびに作り直さないようにする
  const appendLog = useCallback((message: string) => {
    setLogs((prev) => [{ id: (prev[0]?.id ?? 0) + 1, message }, ...prev].slice(0, 8));
  }, []);

  const ChatRoom = usesEvent ? ChatRoomWithEvent : ChatRoomWithoutEvent;

  return (
    <TopicSection
      source={{ fileName: "ChatRoom.tsx", code: sourceCode }}
      title="useEffectEvent：Effect の依存から外したい値を読む"
      description={
        <>
          <p>
            チャットルームに接続する
            Effect。接続し直したいのはルームが変わったときだけだが、接続ログには今のテーマも出したい。
          </p>
          <p>
            useEffectEvent を使わない場合、Effect の中で theme を読むので theme
            も依存に入り、テーマを変えるだけで切断と再接続が起きる。useEffectEvent
            に切り出すと、最新の theme
            を読めるうえに依存には入らないので、テーマを変えても再接続しない。
          </p>
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={usesEvent}
            onChange={(event) => setUsesEvent(event.target.checked)}
          />
          useEffectEvent を使う
        </label>
        <Button onClick={() => setRoomId(roomId === "general" ? "random" : "general")}>
          ルームを切り替える（今: {roomId}）
        </Button>
        <Button variant="secondary" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          テーマを切り替える（今: {theme}）
        </Button>
      </div>
      <ChatRoom roomId={roomId} theme={theme} onLog={appendLog} />
      <ol className="mt-3 space-y-0.5 font-mono text-xs">
        {logs.map((log) => (
          <li key={log.id}>{log.message}</li>
        ))}
      </ol>
    </TopicSection>
  );
}
