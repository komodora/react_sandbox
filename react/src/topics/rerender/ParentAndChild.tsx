import type { ReactNode } from "react";
import { useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

function StaticChild() {
  return (
    <div className="flex items-center gap-2">
      props を受け取らない子 <RenderCount />
    </div>
  );
}

/** 子を自分の中で描く親 */
export function ParentRenderingChild() {
  const [count, setCount] = useState(0);
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <div className="flex items-center gap-2">
        <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
        <RenderCount label="親" />
      </div>
      <StaticChild />
    </div>
  );
}

function ParentWithChildren({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <div className="flex items-center gap-2">
        <Button onClick={() => setCount(count + 1)}>親の count: {count}</Button>
        <RenderCount label="親" />
      </div>
      {children}
    </div>
  );
}

/** 子の要素を親の外側で作り、children として渡す */
export function ParentReceivingChild() {
  return (
    <ParentWithChildren>
      <StaticChild />
    </ParentWithChildren>
  );
}
