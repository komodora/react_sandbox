import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./UseStateSection.tsx?raw";

export function UseStateSection() {
  const [count, setCount] = useState(0);

  const addThreeWithValue = () => {
    // 3 回とも同じ描画の count を見ているので、0 + 1 を 3 回セットするだけになる
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThreeWithUpdater = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <TopicSection
      source={{ fileName: "UseStateSection.tsx", code: sourceCode }}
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
      <p className="text-lg">
        count: <span className="font-mono font-bold">{count}</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={addThreeWithValue}>setCount(count + 1) × 3</Button>
        <Button onClick={addThreeWithUpdater}>setCount(prev =&gt; prev + 1) × 3</Button>
        <Button variant="secondary" onClick={() => setCount(0)}>
          リセット
        </Button>
      </div>
    </TopicSection>
  );
}
