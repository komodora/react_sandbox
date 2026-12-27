import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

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

export function PriceCalculator() {
  return (
    <div className="space-y-2">
      <Price />
      <Quantity />
      <Total />
      <ResetButton />
    </div>
  );
}
