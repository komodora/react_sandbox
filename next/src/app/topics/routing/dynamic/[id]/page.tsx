import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

async function ProductId({ params }: Pick<PageProps<"/topics/routing/dynamic/[id]">, "params">) {
  // params は Promise。どの id で来るかはリクエストが来るまで分からないので、Suspense の内側で待つ
  const { id } = await params;
  return <p className="text-xl font-bold">商品 ID: {id}</p>;
}

export default function Page({ params }: PageProps<"/topics/routing/dynamic/[id]">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      <p className="text-sm text-gray-600">ここまではビルド時に作られた静的な部分</p>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <ProductId params={params} />
      </Suspense>
    </div>
  );
}
