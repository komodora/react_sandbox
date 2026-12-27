import { useDeferredValue, useState } from "react";

import { TopicSection } from "../../components/TopicSection";
import { SlowList } from "./SlowList";
import sourceCode from "./UseDeferredValueSection.tsx?raw";

function SearchBox({ defers }: { defers: boolean }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const listQuery = defers ? deferredQuery : query;
  const isStale = listQuery !== query;

  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">{defers ? "useDeferredValue あり" : "useDeferredValue なし"}</p>
      <input
        className="w-full rounded border border-gray-300 px-2 py-1"
        placeholder="速く打ってみる"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className={isStale ? "opacity-50" : ""}>
        <SlowList label={listQuery || "(空)"} />
      </div>
    </div>
  );
}

export function UseDeferredValueSection() {
  return (
    <TopicSection
      source={{ fileName: "UseDeferredValueSection.tsx", code: sourceCode }}
      title="useDeferredValue：値の反映を一部だけ遅らせる"
      description={
        <>
          <p>
            入力した文字で、描画に約 250ms かかる一覧を作り直す。useDeferredValue
            なしでは、一覧の描画が終わるまで入力欄にも文字が出ず、打つたびに引っかかる。
          </p>
          <p>
            useDeferredValue ありでは、入力欄にはすぐ文字が出て、一覧は少し遅れて追いつく。
            <code>useDeferredValue(query)</code>{" "}
            は、急ぎの描画では前回の値を返し、裏で新しい値での描画を進める。一覧を memo
            で包んでいるのは、前回の値のまま描画するときに一覧の描画を飛ばすため。
          </p>
          <p>
            useTransition は state を更新する側で使い、useDeferredValue
            は値を受け取る側で使う。更新する処理に手が届かないときは useDeferredValue を使う。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <SearchBox defers={false} />
        <SearchBox defers />
      </div>
    </TopicSection>
  );
}
