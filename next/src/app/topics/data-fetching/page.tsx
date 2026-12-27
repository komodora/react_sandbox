import { Suspense } from "react";

import { topics } from "@/app/topics";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { Dedupe } from "./Dedupe";
import { ParallelFetch, SequentialFetch } from "./FetchTiming";
import { PostWithComments } from "./PostWithComments";
import { ProductSearch } from "./ProductSearch";
import { StreamingBlocks } from "./StreamingBlocks";

const dir = "data-fetching";

function Loading({ children }: { children: string }) {
  return <p className="text-sm text-gray-500">{children}</p>;
}

export default function Page({ searchParams }: PageProps<"/topics/data-fetching">) {
  return (
    <>
      <TopicHeader topic={topics.dataFetching} />
      <div className="space-y-10">
        <TopicSection
          title="Server Component で await し、Suspense ごとに流す"
          description={
            <>
              <p>
                Server Component は async 関数にでき、データベースや API を直接 await
                できる。ページを再読み込みすると、見出し（0.5 秒）、本文（1.5 秒）、関連記事（2.5
                秒）が、そろった順に表示される。
              </p>
              <p>
                サーバーは、まずページの外枠と fallback の HTML を返し、各 Suspense
                の中身ができるたびに続きの HTML を同じレスポンスに流す（ストリーミング）。
                <code>connection()</code> は「ここから下はリクエストのたびに作る」という印で、Cache
                Components では、こうした部分を Suspense で囲まないとビルドがエラーになる。
              </p>
            </>
          }
          source={`${dir}/StreamingBlocks.tsx`}
        >
          <StreamingBlocks />
        </TopicSection>

        <TopicSection
          title="params と searchParams は Promise"
          description={
            <>
              <p>
                ページは <code>searchParams</code> を Promise として受け取る。ボタンで{" "}
                <code>?q=</code> を変えると、検索結果だけが読み込み直される。
              </p>
              <p>
                ページの先頭で await せず、Promise のまま子に渡して Suspense
                の内側で待つ。こうすると、URL
                に左右されない外枠を前もって作っておけ、移動したときにすぐ表示できる。
              </p>
            </>
          }
          source={`${dir}/ProductSearch.tsx`}
        >
          <ProductSearch searchParams={searchParams} />
        </TopicSection>

        <TopicSection
          title="Promise を Client Component に渡して use で読む"
          description={
            <>
              <p>
                記事（0.3 秒）を先に表示し、コメント（1.5
                秒）は後から表示する。サーバーはコメントの取得を始めるが await せず、Promise のまま
                Client Component に渡す。Client Component は <code>use()</code>{" "}
                で結果を読み、解決するまでは Suspense の fallback が出る。
              </p>
              <p>
                Client Component でデータを取得し直す（useEffect や TanStack
                Query）のと違い、取得はサーバーで 1 回だけ始まり、結果がストリーミングで届く。
              </p>
            </>
          }
          source={[`${dir}/PostWithComments.tsx`, `${dir}/Comments.tsx`]}
        >
          <Suspense fallback={<Loading>記事を読み込み中…</Loading>}>
            <PostWithComments />
          </Suspense>
        </TopicSection>

        <TopicSection
          title="順番に取得するか、同時に取得するか"
          description={
            <>
              <p>
                どちらも、ユーザー（1 秒）と投稿（1 秒）を取得する。await を 2
                回続けると、前の取得が終わるまで次が始まらず、約 2 秒かかる（ウォーターフォール）。
              </p>
              <p>
                互いの結果を使わない取得は、<code>Promise.all</code> で同時に始めると約 1
                秒で済む。取得を別々の部品に分けて、それぞれを Suspense
                で囲むのも、同時に進める方法の 1 つ。
              </p>
            </>
          }
          source={`${dir}/FetchTiming.tsx`}
        >
          <div className="space-y-1">
            <Suspense fallback={<Loading>順番に取得中…</Loading>}>
              <SequentialFetch />
            </Suspense>
            <Suspense fallback={<Loading>同時に取得中…</Loading>}>
              <ParallelFetch />
            </Suspense>
          </div>
        </TopicSection>

        <TopicSection
          title="React.cache：同じリクエストの中で取得をまとめる"
          description={
            <>
              <p>
                ヘッダーとサイドバーのように、離れた部品が同じデータを必要とすることがある。props
                で受け渡す代わりに、それぞれが取得関数を呼んでよい。関数を <code>React.cache</code>{" "}
                で包んでおけば、1 つのリクエストの中で同じ引数の呼び出しは 1 回にまとめられる。
              </p>
              <p>
                React.cache
                が覚えているのは、そのリクエストの間だけ。リクエストをまたいで結果を使い回すのは、次のネタの{" "}
                <code>"use cache"</code> の役目。
              </p>
            </>
          }
          source={`${dir}/Dedupe.tsx`}
        >
          <Suspense fallback={<Loading>取得中…</Loading>}>
            <Dedupe />
          </Suspense>
        </TopicSection>
      </div>
    </>
  );
}
