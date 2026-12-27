import { TopicSection } from "../../components/TopicSection";
import { SnapshotCounter } from "./SnapshotCounter";
import sourceCode from "./SnapshotCounter.tsx?raw";

export function UseStateSection() {
  return (
    <TopicSection
      source={{ fileName: "SnapshotCounter.tsx", code: sourceCode }}
      title="useState：値を渡すか、更新関数を渡すか"
      description={
        <>
          <p>
            どちらのボタンも <code>setCount</code> を 3 回呼ぶ。値を渡す方は 1 しか増えず、更新関数{" "}
            <code>{"prev => prev + 1"}</code> を渡す方は 3 増える。
          </p>
          <p>
            state
            はその描画の時点の値に固定されている（スナップショット）。直前の値をもとに更新したいときは、更新関数を渡す。
          </p>
        </>
      }
    >
      <SnapshotCounter />
    </TopicSection>
  );
}
