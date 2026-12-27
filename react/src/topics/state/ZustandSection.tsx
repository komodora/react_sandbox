import { create } from "zustand";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./ZustandSection.tsx?raw";

type BearState = {
  bears: number;
  fish: number;
  addBear: () => void;
  addFish: () => void;
};

const useBearStore = create<BearState>()((set) => ({
  bears: 0,
  fish: 0,
  addBear: () => set((state) => ({ bears: state.bears + 1 })),
  addFish: () => set((state) => ({ fish: state.fish + 1 })),
}));

function Bears() {
  const bears = useBearStore((state) => state.bears);
  return (
    <div className="flex items-center gap-2">
      クマ: {bears} <RenderCount />
    </div>
  );
}

function Fish() {
  const fish = useBearStore((state) => state.fish);
  return (
    <div className="flex items-center gap-2">
      魚: {fish} <RenderCount />
    </div>
  );
}

function WholeStore() {
  const { bears, fish } = useBearStore();
  return (
    <div className="flex items-center gap-2">
      全部（セレクタなし）: クマ {bears} / 魚 {fish} <RenderCount />
    </div>
  );
}

function Controls() {
  // 関数は作り直されないので、このコンポーネントは最初の 1 回しか描画されない
  const addBear = useBearStore((state) => state.addBear);
  const addFish = useBearStore((state) => state.addFish);
  return (
    <div className="flex items-center gap-2">
      <Button onClick={addBear}>クマを追加</Button>
      <Button onClick={addFish}>魚を追加</Button>
      <RenderCount />
    </div>
  );
}

export function ZustandSection() {
  return (
    <TopicSection
      source={{ fileName: "ZustandSection.tsx", code: sourceCode }}
      title="Zustand：セレクタで必要な値だけを購読する"
      description={
        <>
          <p>
            ストアは <code>create</code> で作り、コンポーネントは{" "}
            <code>useBearStore(selector)</code> で値を読む。Provider は要らない。
          </p>
          <p>
            クマを追加すると、クマを読んでいるコンポーネントだけが再描画され、魚を読んでいるコンポーネントは再描画されない。セレクタの戻り値が前回と同じなら再描画しないため。セレクタを渡さずにストア全体を読むと、何が変わっても再描画される。
          </p>
        </>
      }
    >
      <div className="space-y-2">
        <Controls />
        <Bears />
        <Fish />
        <WholeStore />
      </div>
    </TopicSection>
  );
}
