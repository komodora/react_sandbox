import { create } from "zustand";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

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

export function BearStore() {
  return (
    <div className="space-y-2">
      <Controls />
      <Bears />
      <Fish />
      <WholeStore />
    </div>
  );
}
