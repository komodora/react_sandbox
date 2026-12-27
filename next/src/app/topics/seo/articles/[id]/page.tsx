import type { Metadata } from "next";
import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

import { findArticle } from "../articles";

type Props = PageProps<"/topics/seo/articles/[id]">;

// 記事ごとに、タブのタイトルや検索結果に出る説明を変える
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).id);
  if (!article) {
    return { title: "記事が見つからない" };
  }
  return {
    // ルートの layout の template（"%s | Next Sandbox"）に当てはめられる
    title: article.title,
    description: article.description,
  };
}

async function ArticleBody({ params }: Pick<Props, "params">) {
  const article = findArticle((await params).id);
  if (!article) {
    return <p>記事が見つからない</p>;
  }
  return (
    <>
      <h1 className="text-2xl font-bold">{article.title}</h1>
      <p>{article.description}</p>
    </>
  );
}

export default function Page({ params }: Props) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/seo">組み込みの部品と SEO に戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <ArticleBody params={params} />
      </Suspense>
    </div>
  );
}
