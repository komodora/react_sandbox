import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./JotaiSection.tsx?raw";

const priceAtom = atom(100);
const quantityAtom = atom(1);
// 他の atom から計算する atom。元の atom が変わったときだけ計算し直す
const totalAtom = atom((get) => get(priceAtom) * get(quantityAtom));

function Price() {
  const [price, setPrice] = useAtom(priceAtom);
  return (
    <div className="flex items-center gap-2">
      単価: {price} 円<Button onClick={() => setPrice(price + 100)}>+100 円</Button>
      <RenderCount />
    </div>
  );
}

function Quantity() {
  const setQuantity = useSetAtom(quantityAtom);
  const quantity = useAtomValue(quantityAtom);
  return (
    <div className="flex items-center gap-2">
      個数: {quantity}
      <Button onClick={() => setQuantity((prev) => prev + 1)}>+1 個</Button>
      <RenderCount />
    </div>
  );
}

function Total() {
  const total = useAtomValue(totalAtom);
  return (
    <div className="flex items-center gap-2">
      合計: <span className="font-bold">{total} 円</span> <RenderCount />
    </div>
  );
}

function ResetButton() {
  // 書き込むだけで読まないので、値が変わってもこのコンポーネントは再描画されない
  const setPrice = useSetAtom(priceAtom);
  const setQuantity = useSetAtom(quantityAtom);
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        onClick={() => {
          setPrice(100);
          setQuantity(1);
        }}
      >
        リセット
      </Button>
      <RenderCount />
    </div>
  );
}

export function JotaiSection() {
  return (
    <TopicSection
      source={{ fileName: "JotaiSection.tsx", code: sourceCode }}
      title="Jotai：小さな atom を組み合わせる"
      description={
        <>
          <p>
            状態を 1 つの大きなストアではなく、単価と個数という小さな atom に分けて持つ。合計は 2
            つの atom から計算する atom で、元の値が変わると自動で計算し直される。
          </p>
          <p>
            単価を変えると、単価と合計だけが再描画され、個数は再描画されない。コンポーネントは読んだ
            atom が変わったときだけ再描画される。<code>useSetAtom</code>{" "}
            は書き込むための関数だけを返すので、値が変わっても再描画されない。
          </p>
          <p>
            Zustand は「1 つのストアから必要な部分を選ぶ」、Jotai は「小さな atom
            を組み合わせる」という考え方の違いがある。
          </p>
        </>
      }
    >
      <div className="space-y-2">
        <Price />
        <Quantity />
        <Total />
        <ResetButton />
      </div>
    </TopicSection>
  );
}
