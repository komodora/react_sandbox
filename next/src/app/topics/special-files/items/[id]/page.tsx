import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

import { items } from "../items";

async function Item({ params }: Pick<PageProps<"/topics/special-files/items/[id]">, "params">) {
  const { id } = await params;
  const item = items.find((i) => i.id === id);
  if (!item) {
    // いちばん近い not-found.tsx に切り替わる
    notFound();
  }
  return <p className="text-xl font-bold">{item.name}</p>;
}

export default function Page({ params }: PageProps<"/topics/special-files/items/[id]">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/special-files">特別なファイルに戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <Item params={params} />
      </Suspense>
    </div>
  );
}
