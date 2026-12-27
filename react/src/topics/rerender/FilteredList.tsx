import { useMemo, useState } from "react";

const words = Array.from({ length: 2000 }, (_, i) => `item-${i.toString().padStart(4, "0")}`);

/** 重い計算の代わりに、1 回あたり 0.05ms 余分に待ちながら絞り込む（2000 件で約 100ms） */
function slowFilter(query: string) {
  return words.filter((word) => {
    const start = performance.now();
    while (performance.now() - start < 0.05) {
      // 何もしない
    }
    return word.includes(query);
  });
}

export function FilteredList({ query, memoized }: { query: string; memoized: boolean }) {
  const [note, setNote] = useState("");

  // フックは条件付きで呼べないので、両方を毎回用意して使う方を選ぶ
  const memoizedResult = useMemo(() => (memoized ? slowFilter(query) : []), [query, memoized]);
  const result = memoized ? memoizedResult : slowFilter(query);

  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">{memoized ? "useMemo あり" : "useMemo なし"}</p>
      <input
        className="w-full rounded border border-gray-300 px-2 py-1"
        placeholder="メモ（絞り込みとは無関係）"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <p className="text-sm text-gray-600">
        「{query}」に一致: {result.length} 件
      </p>
    </div>
  );
}
