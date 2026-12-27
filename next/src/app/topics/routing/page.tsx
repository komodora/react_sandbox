import type { Route } from "next";
import Link from "next/link";

import { topics } from "@/app/topics";
import { DemoLink } from "@/components/DemoLink";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { PendingHint } from "./PendingHint";

const dir = "routing";

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.routing} />
      <div className="space-y-10">
        <TopicSection
          title="layout と template：ページを移動しても state が残るか"
          description={
            <>
              <p>
                デモを開いたら、2 つの Counter を押して文字も入力してから、ページ A / B / C
                を切り替える。layout の中の Counter は state が残り、template の中の Counter
                は毎回初期値に戻る。
              </p>
              <p>
                layout はページを移動しても作り直されず、template
                は子のセグメントが変わるたびに作り直される。移動のたびに Effect
                をやり直したい、入力欄を空に戻したいときに template を使う。
              </p>
              <p>
                ただし、一度表示したページ A に戻ると、template の state も元に戻る。Cache
                Components を有効にしていると、移動する前のページを捨てずに{" "}
                <code>{"<Activity>"}</code> で隠して残しておくため。template
                が作り直されるのは、まだ表示していないページへ移動したとき。
              </p>
            </>
          }
          source={[`${dir}/layout-template/layout.tsx`, `${dir}/layout-template/template.tsx`]}
        >
          <DemoLink href="/topics/routing/layout-template/a">デモを開く</DemoLink>
        </TopicSection>

        <TopicSection
          title="動的ルート：URL の一部を params で受け取る"
          description={
            <>
              <p>
                フォルダ名を <code>[id]</code> にすると、その位置の URL を <code>params.id</code>{" "}
                で受け取れる。<code>[[...slug]]</code> は 0 個以上のセグメントを配列で受け取る。
              </p>
              <p>
                params は Promise
                で、どの値で来るかはリクエストが来るまで分からない。そのため、await する部分を
                Suspense
                で囲み、ほかの部分はビルド時に静的に作っておく。値を前もって列挙できるなら、
                次の節のように <code>generateStaticParams</code> で全部を静的にできる。
              </p>
            </>
          }
          source={`${dir}/docs/[[...slug]]/page.tsx`}
        >
          <div className="flex flex-wrap gap-2">
            <DemoLink href="/topics/routing/dynamic/42">dynamic/42</DemoLink>
            {/* typed routes の型は [[...slug]] のセグメントが 0 個の URL を表せないので、ここだけキャストする */}
            <DemoLink href={"/topics/routing/docs" as Route}>docs</DemoLink>
            <DemoLink href="/topics/routing/docs/react/hooks">docs/react/hooks</DemoLink>
          </div>
        </TopicSection>

        <TopicSection
          title="Route Groups：URL を変えずに layout を分ける"
          description={
            <>
              <p>
                <code>(shop)</code> や <code>(info)</code> のように括弧で囲んだフォルダは URL
                に出ない。cart と about は同じ <code>/topics/routing/groups/</code>{" "}
                の下にあるが、別々の layout（枠の色）で表示される。
              </p>
              <p>
                URL の構造とは別に、layout
                を共有する範囲を決めたいときに使う。管理画面と公開ページで layout
                を分ける、などの使い方がある。
              </p>
            </>
          }
          source={[`${dir}/groups/(shop)/layout.tsx`, `${dir}/groups/(shop)/cart/page.tsx`]}
        >
          <div className="flex gap-2">
            <DemoLink href="/topics/routing/groups/cart">groups/cart</DemoLink>
            <DemoLink href="/topics/routing/groups/about">groups/about</DemoLink>
          </div>
        </TopicSection>

        <TopicSection
          title="Parallel Routes と Intercepting Routes：URL を持つモーダル"
          description={
            <>
              <p>
                ギャラリーで写真を押すと、URL
                は写真のページに変わるが、ギャラリーの上にモーダルとして開く。
                その状態で再読み込みすると、モーダルではなく写真のページが全体に出る。戻るボタンでモーダルが閉じる。
              </p>
              <p>
                <code>@modal</code> フォルダ（スロット）は layout に <code>modal</code>{" "}
                として渡され、
                <code>children</code> と並べて描画される。<code>(.)[id]</code>{" "}
                は、アプリ内の移動で同じ階層の <code>[id]</code>{" "}
                へ行くときだけ横取りして、スロットにモーダルを出す。
              </p>
            </>
          }
          source={[
            `${dir}/gallery/layout.tsx`,
            `${dir}/gallery/@modal/(.)[id]/page.tsx`,
            `${dir}/gallery/@modal/default.tsx`,
          ]}
        >
          <DemoLink href="/topics/routing/gallery">ギャラリーを開く</DemoLink>
        </TopicSection>

        <TopicSection
          title="Link の先読みと useLinkStatus：遷移を待つ間の表示"
          description={
            <>
              <p>
                <code>Link</code>{" "}
                は、画面に入ったリンクの先を本番ビルドで先読みする。先読みを切った（
                <code>prefetch={"{false}"}</code>）リンクで、1.5
                秒かかるページへ移動すると、移動するまで何も起きないように見える。
                <code>useLinkStatus</code> で、遷移を待っている間だけ「移動中…」を出している。
              </p>
              <p>
                遅いページは、全体がそろうまで遷移を待たせる作りなので、
                <code>export const instant = false</code> で「待たせてよい」と明示している。本来は
                loading.tsx や Suspense で、すぐに外枠を出す方がよい（次のネタで扱う）。
              </p>
            </>
          }
          source={[`${dir}/PendingHint.tsx`, `${dir}/slow/page.tsx`]}
        >
          <Link
            href="/topics/routing/slow"
            prefetch={false}
            className="inline-flex items-center rounded bg-blue-600 px-3 py-1 text-sm text-white"
          >
            遅いページへ（先読みなし）
            <PendingHint />
          </Link>
        </TopicSection>
      </div>
    </>
  );
}
