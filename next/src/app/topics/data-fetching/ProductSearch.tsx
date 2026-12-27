import Link from "next/link";
import { Suspense } from "react";

import { searchProducts } from "@/lib/fakeDb";

type SearchParams = PageProps<"/topics/data-fetching">["searchParams"];

async function Results({ searchParams }: { searchParams: SearchParams }) {
  // searchParams は Promise。URL ごとに違う値なので、Suspense の内側で待つ
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const results = await searchProducts(query);
  return (
    <ul className="list-disc pl-6 text-sm">
      {results.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

export function ProductSearch({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {["react", "next", "入門"].map((q) => (
          <Link
            key={q}
            href={`/topics/data-fetching?q=${encodeURIComponent(q)}`}
            scroll={false}
            className="rounded bg-gray-200 px-2 py-0.5 text-sm"
          >
            ?q={q}
          </Link>
        ))}
      </div>
      <Suspense fallback={<p className="text-sm text-gray-500">検索中…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
