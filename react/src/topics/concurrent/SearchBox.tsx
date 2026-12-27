import { useDeferredValue, useState } from "react";

import { SlowList } from "./SlowList";

export function SearchBox({ defers }: { defers: boolean }) {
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
