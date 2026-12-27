import { memo } from "react";

function SlowItem({ text }: { text: string }) {
  const start = performance.now();
  while (performance.now() - start < 1) {
    // 1 件あたり 1ms かけて、重い描画を再現する
  }
  return <li>{text}</li>;
}

/** 250 件を描画するのに約 250ms かかる一覧 */
export const SlowList = memo(function SlowList({ label }: { label: string }) {
  const items = Array.from({ length: 250 }, (_, i) => `${label} ${i + 1}`);
  return (
    <ul className="h-24 overflow-y-auto text-xs text-gray-600">
      {items.map((item) => (
        <SlowItem key={item} text={item} />
      ))}
    </ul>
  );
});
