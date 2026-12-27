import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { ErrorBoundary } from "./ErrorBoundary";
import sourceCode from "./ErrorBoundary.tsx?raw";
import { BuggyCounter, EventHandlerError } from "./ErrorThrowers";

export function ErrorBoundarySection() {
  return (
    <TopicSection
      source={{ fileName: "ErrorBoundary.tsx", code: sourceCode }}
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
