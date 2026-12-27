import { useMemo, useState } from "react";

import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./UseMemoSection.tsx?raw";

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

function FilteredList({ query, memoized }: { query: string; memoized: boolean }) {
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

export function UseMemoSection() {
  const [query, setQuery] = useState("12");

  return (
    <TopicSection
      source={{ fileName: "UseMemoSection.tsx", code: sourceCode }}
      title="useMemo：重い計算の結果を使い回す"
      description={
        <>
          <p>
            どちらも、描画のたびに約 100ms
            かかる絞り込みをする。それぞれの「メモ」欄に文字を打つと、useMemo なしの方は 1
            文字ごとに引っかかり、useMemo ありの方はすぐに反映される。
          </p>
          <p>
            メモを打つと再描画は起きるが、絞り込みの条件 <code>query</code>{" "}
            は変わっていない。useMemo
            は依存が変わらない限り前回の結果を返すので、重い計算をやり直さずに済む。
          </p>
        </>
      }
    >
      <label className="flex items-center gap-2">
        絞り込み
        <input
          className="rounded border border-gray-300 px-2 py-1"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <FilteredList query={query} memoized={false} />
        <FilteredList query={query} memoized />
      </div>
    </TopicSection>
  );
}
