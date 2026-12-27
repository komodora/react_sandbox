import { useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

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

export function ParentWithoutCompiler() {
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

export function ParentWithCompiler() {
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
