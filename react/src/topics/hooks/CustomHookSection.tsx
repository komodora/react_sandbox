import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./CustomHookSection.tsx?raw";
import { useStopwatch } from "./useStopwatch";

function Stopwatch({ label }: { label: string }) {
  const { elapsedMs, isRunning, start, stop, reset } = useStopwatch();

  return (
    <div className="flex items-center gap-3">
      <span className="w-12">{label}</span>
      <span className="w-20 font-mono text-lg">{(elapsedMs / 1000).toFixed(2)}s</span>
      {isRunning ? <Button onClick={stop}>止める</Button> : <Button onClick={start}>動かす</Button>}
      <Button variant="secondary" onClick={reset}>
        リセット
      </Button>
    </div>
  );
}

export function CustomHookSection() {
  return (
    <TopicSection
      source={{ fileName: "CustomHookSection.tsx", code: sourceCode }}
      title="カスタムフック：state と Effect の組み合わせを再利用する"
      description={
        <>
          <p>
            ストップウォッチの処理（経過時間の state、動いているかの state、タイマーを動かす
            Effect）を <code>useStopwatch</code>{" "}
            に切り出した。コンポーネント側は返ってきた値と関数を使うだけになる。
          </p>
          <p>
            2
            つのストップウォッチは別々に動く。カスタムフックが再利用するのは処理の手順であり、state
            そのものは呼び出したコンポーネントごとに別に持つ。
          </p>
        </>
      }
    >
      <div className="space-y-2">
        <Stopwatch label="A" />
        <Stopwatch label="B" />
      </div>
    </TopicSection>
  );
}
