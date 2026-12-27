import { useRef, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./UseRefSection.tsx?raw";

export function UseRefSection() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <TopicSection
      source={{ fileName: "UseRefSection.tsx", code: sourceCode }}
      title="useRef：描画に使わない値と、DOM への参照"
      description={
        <>
          <p>
            「ref を +1」を押しても画面の数は変わらず、描画回数も増えない。ref
            の値を書き換えても再描画は起きないため。その後「state を +1」を押すと再描画が起き、ref
            に溜まっていた値がまとめて画面に出る。
          </p>
          <p>
            タイマーの ID や前回の値など、覚えておきたいが画面には出さない値は ref に持つ。また、ref
            を要素の <code>ref</code> に渡すと、その DOM を直接操作できる。
          </p>
        </>
      }
    >
      <div className="flex items-center gap-3">
        <span>
          state: <span className="font-mono font-bold">{stateCount}</span>
        </span>
        <span>
          ref:{" "}
          {/* 普段は描画中に ref を読まない。ここでは ref が描画と連動しないことを見せるため、あえて読む */}
          <span className="font-mono font-bold">{refCount.current}</span>
        </span>
        <RenderCount />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={() => setStateCount(stateCount + 1)}>state を +1</Button>
        <Button
          onClick={() => {
            refCount.current += 1;
          }}
        >
          ref を +1
        </Button>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <input
          ref={inputRef}
          className="rounded border border-gray-300 px-2 py-1"
          placeholder="ここにフォーカスする"
        />
        <Button variant="secondary" onClick={() => inputRef.current?.focus()}>
          入力欄にフォーカス
        </Button>
      </div>
    </TopicSection>
  );
}
