import { cacheLife } from "next/cache";
import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

// ビルド時に作っておくのは 1 と 2 だけ。ほかの id は、最初に開かれたときに作って保存する
export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}

async function getArticle(id: string) {
  "use cache";
  cacheLife("max");
  return {
    title: `記事 ${id}`,
    renderedAt: new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" }),
  };
}

async function Article({ params }: Pick<PageProps<"/topics/rendering/isr/[id]">, "params">) {
  const { id } = await params;
  const article = await getArticle(id);
  return (
    <div className="rounded border border-gray-200 bg-gray-50 p-4 text-sm">
      <p className="text-lg">{article.title}</p>
      <p>作った時刻: {article.renderedAt}</p>
    </div>
  );
}

export default function Page({ params }: PageProps<"/topics/rendering/isr/[id]">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/rendering">描画の方式に戻る</BackLink>
      <Suspense fallback={<p className="text-sm text-gray-500">読み込み中…</p>}>
        <Article params={params} />
      </Suspense>
    </div>
  );
}
