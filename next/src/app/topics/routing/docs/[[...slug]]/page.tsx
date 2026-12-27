import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

async function Segments({ params }: Pick<PageProps<"/topics/routing/docs/[[...slug]]">, "params">) {
  // [[...slug]] は 0 個以上のセグメントを配列で受け取る。/docs そのものでは undefined になる
  const { slug } = await params;
  return (
    <p className="font-mono">slug = {slug === undefined ? "undefined" : JSON.stringify(slug)}</p>
  );
}

export default function Page({ params }: PageProps<"/topics/routing/docs/[[...slug]]">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <Segments params={params} />
      </Suspense>
    </div>
  );
}
