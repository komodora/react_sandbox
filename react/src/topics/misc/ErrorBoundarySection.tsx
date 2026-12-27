import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { ErrorBoundary } from "./ErrorBoundary";
import sourceCode from "./ErrorBoundarySection.tsx?raw";

function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 3) {
    throw new Error("count が 3 になったので描画中にエラーを投げた");
  }
  return <Button onClick={() => setCount(count + 1)}>count: {count}（3 で壊れる）</Button>;
}

function EventHandlerError() {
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

export function ErrorBoundarySection() {
  return (
    <TopicSection
      source={{ fileName: "ErrorBoundarySection.tsx", code: sourceCode }}
      title="Error Boundary：描画中のエラーで画面全体が消えないようにする"
      description={
        <>
          <p>
            ボタンを 3 回押すと、BuggyCounter が描画中にエラーを投げる。Error Boundary
            がないと、React はアプリ全体を画面から消してしまう。ここでは Error Boundary
            がエラーを受け止め、その範囲だけを代わりの表示に差し替えている。「やり直す」で元に戻せる。
          </p>
          <p>
            Error Boundary が受け止めるのは描画中（と Effect の中）のエラーだけ。イベントハンドラや
            setTimeout、Promise の中のエラーは受け止めないので、try/catch などで自分で扱う。
          </p>
        </>
      }
    >
      <div className="space-y-3">
        <ErrorBoundary
          fallback={(error, reset) => (
            <div className="flex items-center gap-2 rounded border border-red-300 bg-red-50 p-2">
              <span className="text-sm text-red-700">エラー: {error.message}</span>
              <Button variant="secondary" onClick={reset}>
                やり直す
              </Button>
            </div>
          )}
        >
          <BuggyCounter />
        </ErrorBoundary>
        <EventHandlerError />
      </div>
    </TopicSection>
  );
}
