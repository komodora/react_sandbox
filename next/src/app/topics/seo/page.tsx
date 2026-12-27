import type { Metadata } from "next";

import { topics } from "@/app/topics";
import { DemoLink } from "@/components/DemoLink";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { articles } from "./articles/articles";
import { FontDemo } from "./FontDemo";
import { ImageDemo } from "./ImageDemo";
import { ScriptDemo } from "./ScriptDemo";

const dir = "seo";

// 決まったメタデータは、page や layout から metadata として export する
export const metadata: Metadata = {
  title: topics.seo.title,
  description: topics.seo.summary,
};

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.seo} />
      <div className="space-y-10">
        <TopicSection
          title="next/image：画像を最適化して配る"
          description={
            <>
              <p>
                <code>next/image</code> の <code>Image</code>{" "}
                は、表示される大きさに合わせて縮小し、WebP
                などの軽い形式に変えた画像を配る。画面に近づくまで読み込まない（lazy loading）。
              </p>
              <p>
                幅と高さが分かっているので、読み込み中も場所が確保され、表示がずれない。画像を静的に
                import すると、幅・高さ・ぼかし用の小さな画像が自動で入る。DevTools で img
                を見ると、src が <code>/_next/image?url=...&amp;w=...</code> になっている。
              </p>
            </>
          }
          source={`${dir}/ImageDemo.tsx`}
        >
          <ImageDemo />
        </TopicSection>

        <TopicSection
          title="next/font：フォントを自分のサーバーから配る"
          description={
            <>
              <p>
                <code>next/font/google</code> は、ビルド時に Google Fonts
                からフォントを取得し、自分のサーバーから配る。表示のたびに Google
                へ問い合わせないので、速く、利用者の情報も外へ出ない。
              </p>
              <p>
                フォントが届くまでの代わりのフォントの大きさを合わせるので、切り替わったときに表示がずれにくい。返ってきた{" "}
                <code>className</code> を要素に付けて使う。
              </p>
            </>
          }
          source={[`${dir}/fonts.ts`, `${dir}/FontDemo.tsx`]}
        >
          <FontDemo />
        </TopicSection>

        <TopicSection
          title="next/script：外部のスクリプトを読み込む時機を決める"
          description={
            <>
              <p>
                <code>next/script</code> の <code>Script</code>{" "}
                は、解析ツールなどのスクリプトを、いつ読み込むかを <code>strategy</code>{" "}
                で決められる。afterInteractive（既定）はページが操作できるようになった後、lazyOnload
                はブラウザの手が空いた後に読み込む。
              </p>
              <p>
                同じスクリプトは、ページを移動しても 1 回しか読み込まれない。<code>onLoad</code>{" "}
                を使うには Client Component にする。
              </p>
            </>
          }
          source={`${dir}/ScriptDemo.tsx`}
        >
          <ScriptDemo />
        </TopicSection>

        <TopicSection
          title="Metadata と generateMetadata：タイトルと説明を決める"
          description={
            <>
              <p>
                page や layout から <code>metadata</code> を export
                すると、タブのタイトルや検索結果に出る説明（head の title と
                meta）になる。このページも metadata を export していて、タブのタイトルが「
                {topics.seo.title} | Next Sandbox」になっている。
              </p>
              <p>
                記事ごとに変えたいときは、<code>generateMetadata</code> で params
                などから作る。記事を開くと、タブのタイトルが記事の名前になる。
              </p>
            </>
          }
          source={`${dir}/articles/[id]/page.tsx`}
        >
          <div className="flex flex-wrap gap-2">
            {articles.map((article) => (
              <DemoLink key={article.id} href={`/topics/seo/articles/${article.id}`}>
                {article.title}
              </DemoLink>
            ))}
          </div>
        </TopicSection>

        <TopicSection
          title="opengraph-image と sitemap：ファイルを置くだけのメタデータ"
          description={
            <>
              <p>
                <code>opengraph-image.tsx</code> を置くと、SNS で共有されたときの画像を JSX
                から作り、その場所のページの meta に自動で入れる。下の画像は、記事 1 の OG 画像。
              </p>
              <p>
                <code>sitemap.ts</code> を置くと、検索エンジン向けの URL の一覧（
                <a href="/topics/seo/sitemap.xml" className="text-blue-600 underline">
                  sitemap.xml
                </a>
                ）を配る。クローラーへの指示を書く <code>robots.ts</code> は、app
                の直下にだけ置ける。
              </p>
            </>
          }
          source={[`${dir}/articles/[id]/opengraph-image.tsx`, `${dir}/sitemap.ts`]}
        >
          {/* biome-ignore lint/performance/noImgElement: 生成された画像そのものを見せたいので、最適化しない */}
          <img
            src="/topics/seo/articles/1/opengraph-image"
            alt="記事 1 の OG 画像"
            className="w-full rounded"
          />
        </TopicSection>
      </div>
    </>
  );
}
