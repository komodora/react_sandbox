import { useRef, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

export function RefVsState() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <div className="flex items-center gap-3">
        <span>state: {stateCount}</span>
        {/* 普段は描画中に ref を読まない。ここでは ref が描画と連動しないことを見せるため、あえて読む */}
        <span>ref: {refCount.current}</span>
        <RenderCount />
      </div>
      <div className="mt-3 flex gap-2">
        <Button onClick={() => setStateCount(stateCount + 1)}>state を +1</Button>
        <Button
          onClick={() => {
            refCount.current += 1;
          }}
        >
          ref を +1
        </Button>
      </div>
      <div className="mt-4 flex gap-2">
        <input
          ref={inputRef}
          className="rounded border px-2 py-1"
          placeholder="ここにフォーカスする"
        />
        <Button variant="secondary" onClick={() => inputRef.current?.focus()}>
          入力欄にフォーカス
        </Button>
      </div>
    </>
  );
}
