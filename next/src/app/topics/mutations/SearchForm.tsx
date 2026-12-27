import Form from "next/form";
import { Suspense } from "react";

import { searchProducts } from "@/lib/fakeDb";

type SearchParams = PageProps<"/topics/mutations">["searchParams"];

async function Results({ searchParams }: { searchParams: SearchParams }) {
  const { q } = await searchParams;
  if (typeof q !== "string" || q === "") {
    return <p className="text-sm text-gray-500">キーワードを入れて検索する</p>;
  }
  const results = await searchProducts(q);
  return (
    <ul className="list-disc pl-6 text-sm">
      {results.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
      {results.length === 0 && <li>見つからない</li>}
    </ul>
  );
}

export function SearchForm({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="space-y-2">
      {/* action に URL を渡すと、送信で ?q=... を付けたページへ、ページを読み込み直さずに移動する */}
      <Form action="/topics/mutations" scroll={false} className="flex items-center gap-2">
        <input
          name="q"
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          placeholder="react / next / 入門"
        />
        <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
          検索
        </button>
      </Form>
      <Suspense fallback={<p className="text-sm text-gray-500">検索中…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
