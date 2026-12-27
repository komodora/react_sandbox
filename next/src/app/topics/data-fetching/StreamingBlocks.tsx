import { connection } from "next/server";
import { Suspense } from "react";

import { getDelayedText } from "@/lib/fakeDb";

async function Block({ label, ms }: { label: string; ms: number }) {
  // リクエストのたびに取得し直すデータであることを示す。これより下は事前描画されない
  await connection();
  const text = await getDelayedText(label, ms);
  return <p className="rounded bg-white px-2 py-1">{text}</p>;
}

function Fallback({ children }: { children: string }) {
  return <p className="rounded bg-gray-200 px-2 py-1 text-gray-500">{children}</p>;
}

/** Suspense ごとに、データがそろった順で HTML がサーバーから流れてくる */
export function StreamingBlocks() {
  return (
    <div className="space-y-1">
      <Suspense fallback={<Fallback>見出しを読み込み中…</Fallback>}>
        <Block label="見出し" ms={500} />
      </Suspense>
      <Suspense fallback={<Fallback>本文を読み込み中…</Fallback>}>
        <Block label="本文" ms={1500} />
      </Suspense>
      <Suspense fallback={<Fallback>関連記事を読み込み中…</Fallback>}>
        <Block label="関連記事" ms={2500} />
      </Suspense>
    </div>
  );
}
