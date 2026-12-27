import { memo, useCallback, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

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

export function MemoChildren() {
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState("");

  // 描画のたびに新しい関数になる
  const handleSelectInline = () => setSelected("inline");
  // 依存が変わらない限り、前回と同じ関数を返す
  const handleSelectStable = useCallback(() => setSelected("stable"), []);

  return (
    <>
      <div className="flex items-center gap-3">
        <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
        <span className="text-sm text-gray-600">最後に選んだもの: {selected || "なし"}</span>
      </div>
      <div className="mt-3 space-y-2">
        <PlainChild label="memo なし" onSelect={handleSelectInline} />
        <MemoChild label="memo あり + 毎回作る関数" onSelect={handleSelectInline} />
        <MemoChild label="memo あり + useCallback の関数" onSelect={handleSelectStable} />
      </div>
    </>
  );
}
