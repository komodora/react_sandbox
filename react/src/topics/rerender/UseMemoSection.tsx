import { useState } from "react";

import { TopicSection } from "../../components/TopicSection";
import { FilteredList } from "./FilteredList";
import sourceCode from "./FilteredList.tsx?raw";

export function UseMemoSection() {
  const [query, setQuery] = useState("12");

  return (
    <TopicSection
      source={{ fileName: "FilteredList.tsx", code: sourceCode }}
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
