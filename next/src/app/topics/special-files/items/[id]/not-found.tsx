import Link from "next/link";

/** notFound() を呼ぶと、ページの代わりにこれが出る。props は受け取らない */
export default function NotFound() {
  return (
    <div className="space-y-2 rounded border border-gray-300 bg-white p-3">
      <p className="font-bold">not-found.tsx を表示中：その商品は見つからない</p>
      <Link href="/topics/special-files" className="text-sm text-blue-700 underline">
        特別なファイルに戻る
      </Link>
    </div>
  );
}
