import { useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./ReactCompilerSection.tsx?raw";

function Child({ onSelect }: { onSelect: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" onClick={onSelect}>
        選ぶ
      </Button>
      子 <RenderCount />
    </div>
  );
}

function ParentWithoutCompiler() {
  const [count, setCount] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">Compiler なし</p>
      <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
      <p className="text-sm text-gray-600">選んだ回数: {selectedCount}</p>
      <Child onSelect={() => setSelectedCount((prev) => prev + 1)} />
    </div>
  );
}

function ParentWithCompiler() {
  "use memo";
  const [count, setCount] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">Compiler あり（"use memo"）</p>
      <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
      <p className="text-sm text-gray-600">選んだ回数: {selectedCount}</p>
      <Child onSelect={() => setSelectedCount((prev) => prev + 1)} />
    </div>
  );
}

export function ReactCompilerSection() {
  return (
    <TopicSection
      source={{ fileName: "ReactCompilerSection.tsx", code: sourceCode }}
      title="React Compiler：memo を書かずに自動で最適化する"
      description={
        <>
          <p>
            2 つの親はまったく同じコードで、違いは右の親の先頭にある <code>"use memo"</code>{" "}
            だけ。このアプリは、この指示を書いたコンポーネントだけを React Compiler
            が変換するように設定している。
          </p>
          <p>
            親の count を増やすと、左の子は毎回再描画され、右の子は再描画されない。Compiler
            は、関数や JSX を依存する値が変わったときだけ作り直すコードに変換する。そのため、memo や
            useCallback を手で書いたのと同じ効果になる。React DevTools
            では、変換されたコンポーネントに「Memo ✨」の印がつく。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ParentWithoutCompiler />
        <ParentWithCompiler />
      </div>
    </TopicSection>
  );
}
