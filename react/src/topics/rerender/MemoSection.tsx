import { memo, useCallback, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./MemoSection.tsx?raw";

type ChildProps = { label: string; onSelect: () => void };

function PlainChild({ label, onSelect }: ChildProps) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" onClick={onSelect}>
        選ぶ
      </Button>
      {label} <RenderCount />
    </div>
  );
}

const MemoChild = memo(PlainChild);

export function MemoSection() {
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState("");

  // 描画のたびに新しい関数になる
  const handleSelectInline = () => setSelected("inline");
  // 依存が変わらない限り、前回と同じ関数を返す
  const handleSelectStable = useCallback(() => setSelected("stable"), []);

  return (
    <TopicSection
      source={{ fileName: "MemoSection.tsx", code: sourceCode }}
      title="memo と useCallback：props が同じなら再描画を飛ばす"
      description={
        <>
          <p>
            <code>memo</code> で包んだコンポーネントは、props が前回と同じ（
            <code>Object.is</code> で等しい）なら再描画を飛ばす。親の count
            を増やして、どの子が再描画されるか比べる。
          </p>
          <p>
            memo で包んでも、関数やオブジェクトを描画のたびに作り直して渡すと、毎回「違う
            props」と判定されて効かない。
            <code>useCallback</code>（関数）や <code>useMemo</code>
            （オブジェクト）で同じ参照を保つと、memo が効く。
          </p>
        </>
      }
    >
      <div className="flex items-center gap-3">
        <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
        <span className="text-sm text-gray-600">最後に選んだもの: {selected || "なし"}</span>
      </div>
      <div className="mt-3 space-y-2">
        <PlainChild label="memo なし" onSelect={handleSelectInline} />
        <MemoChild label="memo あり + 毎回作る関数" onSelect={handleSelectInline} />
        <MemoChild label="memo あり + useCallback の関数" onSelect={handleSelectStable} />
      </div>
    </TopicSection>
  );
}
