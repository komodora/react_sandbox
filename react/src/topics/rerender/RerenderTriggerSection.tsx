import { type ReactNode, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./RerenderTriggerSection.tsx?raw";

function StaticChild() {
  return (
    <div className="flex items-center gap-2">
      props を受け取らない子 <RenderCount />
    </div>
  );
}

function ParentRenderingChild() {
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

export function RerenderTriggerSection() {
  return (
    <TopicSection
      source={{ fileName: "RerenderTriggerSection.tsx", code: sourceCode }}
      title="再描画が起きる条件"
      description={
        <>
          <p>
            コンポーネントは、自分の state
            が変わったときと、親が再描画されたときに再描画される。props
            が変わったかどうかは関係ない。左の例では、props
            を受け取らない子も親と一緒に再描画される。
          </p>
          <p>
            右の例では、子を親の中で描くのではなく <code>children</code>{" "}
            として外から渡している。子の要素を作っているのは親の外側なので、親の state
            が変わっても子は再描画されない。memo を使わずに再描画を減らせる手段として覚えておく。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ParentRenderingChild />
        <ParentWithChildren>
          <StaticChild />
        </ParentWithChildren>
      </div>
    </TopicSection>
  );
}
