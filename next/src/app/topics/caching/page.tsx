import { Suspense } from "react";

import { topics } from "@/app/topics";
import { RefreshButton } from "@/components/RefreshButton";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { CachedTime, UncachedTime } from "./CachedVsUncached";
import { LangLinks, LocalizedGreeting } from "./CacheKey";
import { PerRequestRandom, SharedRandom } from "./RandomValues";
import { CachedPart, DynamicPart, StaticPart } from "./ShellParts";
import { ShortLived } from "./ShortLived";

const dir = "caching";

function Loading({ children }: { children: string }) {
  return <p className="rounded bg-gray-200 px-2 py-1 text-sm text-gray-500">{children}</p>;
}

export default function Page({ searchParams }: PageProps<"/topics/caching">) {
  return (
    <>
      <TopicHeader topic={topics.caching} />
      <div className="mb-6">
        <RefreshButton />
        <p className="mt-1 text-xs text-gray-500">
          このボタンか、ページの再読み込みで、各節の時刻が変わるかを確かめる
        </p>
      </div>
      <div className="space-y-10">
        <TopicSection
          title={'"use cache"：結果を保存して使い回す'}
          description={
            <>
              <p>
                描画し直すと、キャッシュなしの時刻は毎回変わり、<code>"use cache"</code>{" "}
                を付けた部品の時刻は変わらない。"use cache"
                は、関数や部品の戻り値を保存し、次からは実行せずに保存した結果を返す。
              </p>
              <p>
                Cache Components
                では、データの取得は既定でリクエストのたびに行われ、使い回したいものだけに "use
                cache" を付ける。保存する期間は <code>cacheLife</code>{" "}
                で決める（付けないと既定の期間になるので、明示するのがよい）。
              </p>
            </>
          }
          source={`${dir}/CachedVsUncached.tsx`}
        >
          <div className="space-y-1">
            <Suspense fallback={<Loading>読み込み中…</Loading>}>
              <UncachedTime />
            </Suspense>
            <CachedTime />
          </div>
        </TopicSection>

        <TopicSection
          title="キャッシュのキー：引数ごとに別々に保存される"
          description={
            <>
              <p>
                "use cache" の関数に渡した引数（部品なら props）は、キャッシュのキーになる。
                <code>?lang=ja</code> と <code>?lang=en</code>{" "}
                を行き来すると、それぞれ最初に作った時刻のまま表示される。
              </p>
              <p>
                "use cache" の中では、searchParams や <code>cookies()</code>{" "}
                のようなリクエストごとの値を読めない。キャッシュの外で値を取り出し、引数として渡す。
              </p>
            </>
          }
          source={`${dir}/CacheKey.tsx`}
        >
          <div className="space-y-2">
            <LangLinks />
            <Suspense fallback={<Loading>読み込み中…</Loading>}>
              <LocalizedGreeting searchParams={searchParams} />
            </Suspense>
          </div>
        </TopicSection>

        <TopicSection
          title="cacheLife：いつ古くなり、いつ作り直すか"
          description={
            <>
              <p>
                この部品は、作ってから 10 秒（<code>revalidate</code>
                ）たつと古い扱いになる。10
                秒以上たってから描画し直すと、まず古い時刻のまま表示され、裏で作り直される。もう一度描画し直すと、新しい時刻になる（stale-while-revalidate）。
              </p>
              <p>
                <code>"seconds"</code>、<code>"minutes"</code>、<code>"hours"</code>{" "}
                などの決まった設定もある。期間が短すぎるもの（<code>expire</code> が 5
                分未満など）は事前描画されず、リクエストのたびに作る扱いになる。また、
                <code>stale</code> が 5 分未満のものは、移動のために先読みする外枠（App
                Shell）から外れる。どちらも Suspense で囲む必要があり、このデモも囲んでいる。
              </p>
            </>
          }
          source={`${dir}/ShortLived.tsx`}
        >
          <Suspense fallback={<Loading>読み込み中…</Loading>}>
            <ShortLived />
          </Suspense>
        </TopicSection>

        <TopicSection
          title="静的シェルと Partial Prerendering"
          description={
            <>
              <p>
                ビルド時に、ページのうち前もって作れる部分を
                HTML（静的シェル）にしておく。静的な部分と "use cache"
                の結果はシェルに入り、リクエストのたびに作る部分はシェルに Suspense の fallback
                だけが入る。
              </p>
              <p>
                ページを再読み込みすると、静的な部分とキャッシュの部分（作るのに 1
                秒かかるが、保存済み）はすぐに表示され、動的な部分だけが 1 秒遅れて流れてくる。1
                つのページの中で静的と動的を混ぜられるこの仕組みを、Partial
                Prerendering（PPR）と呼ぶ。
              </p>
            </>
          }
          source={`${dir}/ShellParts.tsx`}
        >
          <div className="space-y-1">
            <StaticPart />
            <CachedPart />
            <Suspense fallback={<Loading>動的: 読み込み中…</Loading>}>
              <DynamicPart />
            </Suspense>
          </div>
        </TopicSection>

        <TopicSection
          title="乱数と現在時刻：使い回すか、毎回作るかを明示する"
          description={
            <>
              <p>
                <code>Math.random()</code> や <code>new Date()</code>{" "}
                は、実行するたびに値が変わる。Cache Components
                では、そのまま書くとエラーになり、全員で 1 つの値を使い回す（"use
                cache"）か、リクエストごとに作るかを選ぶ必要がある。
              </p>
              <p>
                リクエストごとに作るときは、その前に <code>await io()</code> を書く。io()
                は事前描画をそこで止める印で、リクエストを待つ <code>connection()</code>{" "}
                と違い、"use cache" の中で呼んでもエラーにならない。
              </p>
            </>
          }
          source={`${dir}/RandomValues.tsx`}
        >
          <div className="space-y-1">
            <SharedRandom />
            <Suspense fallback={<Loading>読み込み中…</Loading>}>
              <PerRequestRandom />
            </Suspense>
          </div>
        </TopicSection>
      </div>
    </>
  );
}
