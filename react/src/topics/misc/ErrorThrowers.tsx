import { useState } from "react";

import { Button } from "../../components/Button";

export function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 3) {
    throw new Error("count が 3 になったので描画中にエラーを投げた");
  }
  return <Button onClick={() => setCount(count + 1)}>count: {count}（3 で壊れる）</Button>;
}

export function EventHandlerError() {
  const [message, setMessage] = useState("");
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        onClick={() => {
          try {
            throw new Error("イベントハンドラの中のエラー");
          } catch (error) {
            // Error Boundary はイベントハンドラのエラーを受け止めないので、自分で扱う
            setMessage(error instanceof Error ? error.message : String(error));
          }
        }}
      >
        イベントハンドラでエラー
      </Button>
      {message && <span className="text-sm text-red-600">自分で受け止めた: {message}</span>}
    </div>
  );
}
