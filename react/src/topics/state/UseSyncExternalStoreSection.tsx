import { useSyncExternalStore } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./UseSyncExternalStoreSection.tsx?raw";

/** React の外にある、最小限のストア */
function createStore<T>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setState: (next: T) => {
      state = next;
      for (const listener of listeners) {
        listener();
      }
    },
  };
}

const counterStore = createStore(0);

function Counter({ label }: { label: string }) {
  const count = useSyncExternalStore(counterStore.subscribe, counterStore.getSnapshot);
  return (
    <div className="flex items-center gap-2">
      {label}: <span className="font-mono font-bold">{count}</span>
      <Button onClick={() => counterStore.setState(count + 1)}>+1</Button>
      <RenderCount />
    </div>
  );
}

function subscribeResize(listener: () => void) {
  window.addEventListener("resize", listener);
  return () => window.removeEventListener("resize", listener);
}

function WindowWidth() {
  const width = useSyncExternalStore(subscribeResize, () => window.innerWidth);
  return <p>ウィンドウの幅: {width}px（ウィンドウの大きさを変えると追従する）</p>;
}

export function UseSyncExternalStoreSection() {
  return (
    <TopicSection
      source={{ fileName: "UseSyncExternalStoreSection.tsx", code: sourceCode }}
      title="useSyncExternalStore：React の外にある状態を読む"
      description={
        <>
          <p>
            <code>counterStore</code> は React とは無関係な、普通の JavaScript
            のオブジェクト。useSyncExternalStore
            に「購読する関数」と「今の値を返す関数」を渡すと、ストアが変わったときに再描画される。離れた
            2 つのコンポーネントが、props も Context も使わずに同じ値を共有している。
          </p>
          <p>
            ウィンドウの幅のように、ブラウザが持っている値も同じ方法で読める。次の節の Zustand
            も、内部ではこの仕組みで React とつながっている。
          </p>
        </>
      }
    >
      <div className="space-y-2">
        <Counter label="カウンター A" />
        <Counter label="カウンター B" />
        <WindowWidth />
      </div>
    </TopicSection>
  );
}
