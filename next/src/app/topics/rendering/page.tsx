import { topics } from "@/app/topics";
import { DemoLink } from "@/components/DemoLink";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { LazyWindowSize } from "./LazyWindowSize";

const dir = "rendering";

const kinds = [
  { href: "/topics/rendering/kinds/static", label: "○ Static" },
  { href: "/topics/rendering/kinds/partial", label: "◐ Partial Prerender" },
  { href: "/topics/rendering/kinds/dynamic", label: "ƒ Dynamic" },
] as const;

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.rendering} />
      <p className="mb-8 max-w-3xl rounded border border-amber-300 bg-amber-50 p-3 text-sm">
        開発サーバーは、リクエストのたびにページを作るので、この違いはほとんど見えない。
        <code>task start:next</code> でビルドして本番のサーバー（
        <code>http://localhost:3001</code>）を起動し、そちらで確かめる。
      </p>
      <div className="space-y-10">
        <TopicSection
          title="○ / ◐ / ƒ：ルートごとの作られ方"
          description={
            <>
              <p>
                <code>next build</code>{" "}
                の出力では、ルートごとに記号が付く。○（Static）はページ全体をビルド時に作る。◐（Partial
                Prerender）は外枠をビルド時に作り、Suspense
                の中だけをリクエストのたびに作る。ƒ（Dynamic）は前もって作る部分がなく、リクエストのたびに全体を作る。
              </p>
              <p>
                Cache Components では、記号はルートの設定ではなく、部品の書き方で決まる。Suspense
                の外でリクエストを待つと ƒ になり、Next.js は警告を出す（避けたいので、ふつうは ◐
                を目指す）。本番のサーバーで各ページを再読み込みし、どちらの時刻が変わるかを確かめる。
              </p>
            </>
          }
          source={[
            `${dir}/kinds/static/page.tsx`,
            `${dir}/kinds/partial/page.tsx`,
            `${dir}/kinds/dynamic/page.tsx`,
            `${dir}/renderTimes.tsx`,
          ]}
        >
          <div className="flex flex-wrap gap-2">
            {kinds.map(({ href, label }) => (
              <DemoLink key={href} href={href}>
                {label}
              </DemoLink>
            ))}
          </div>
        </TopicSection>

        <TopicSection
          title="generateStaticParams と ISR：一部だけ前もって作る"
          description={
            <>
              <p>
                動的なルートで <code>generateStaticParams</code>{" "}
                が返した値は、ビルド時にページを作っておく。それ以外の値は、最初に開かれたときに作って保存し、次からは保存したページを返す（Incremental
                Static Regeneration）。
              </p>
              <p>
                本番のサーバーで開くと、記事 1 と 2 はビルドした時刻、記事 3 と 4
                は最初に開いた時刻になり、どちらも再読み込みしても変わらない。params を Suspense
                の中で読むので、作られていない記事でも、外枠はすぐに表示される。
              </p>
            </>
          }
          source={`${dir}/isr/[id]/page.tsx`}
        >
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "4"].map((id) => (
              <DemoLink key={id} href={`/topics/rendering/isr/${id}`}>
                記事 {id}
              </DemoLink>
            ))}
          </div>
        </TopicSection>

        <TopicSection
          title="next/dynamic：サーバーで描画しない部品"
          description={
            <>
              <p>
                Client Component も、最初の表示ではサーバーで HTML に描画される。
                <code>window</code>{" "}
                などブラウザにしかないものを使う部品は、サーバーで描画するとエラーになる。
              </p>
              <p>
                <code>next/dynamic</code> に <code>ssr: false</code>{" "}
                を付けると、その部品はサーバーで描画されず、ブラウザでコードを読み込んでから描画される。サーバーが返す
                HTML には loading の内容だけが入る。ssr: false は Client Component
                の中でだけ使える。
              </p>
            </>
          }
          source={[`${dir}/LazyWindowSize.tsx`, `${dir}/WindowSize.tsx`]}
        >
          <LazyWindowSize />
        </TopicSection>
      </div>
    </>
  );
}
