import { Suspense } from "react";

import { topics } from "@/app/topics";
import { RefreshButton } from "@/components/RefreshButton";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { ApiTester } from "./ApiTester";
import { OrderForm, OrderLog } from "./OrderLog";
import { ProxyHeader } from "./ProxyHeader";
import { FavoriteForm, RequestInfo } from "./RequestInfo";

const dir = "server-entry";

function Loading() {
  return <p className="text-sm text-gray-500">読み込み中…</p>;
}

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.serverEntry} />
      <div className="space-y-10">
        <TopicSection
          title="Route Handlers：API の入り口を作る"
          description={
            <>
              <p>
                <code>route.ts</code> に <code>GET</code> や <code>POST</code>{" "}
                という名前の関数を書くと、その URL が API になる。Web 標準の <code>Request</code>{" "}
                を受け取り、
                <code>Response</code> を返す。画面を返す page.tsx と、同じ場所には置けない。
              </p>
              <p>
                Cache Components では、GET もページと同じ考え方になる。リクエストの情報を読まない
                GET はビルド時に作った応答を返し続け（「GET 静的」の builtAt は変わらない）、URL
                などを読む GET はリクエストのたびに実行される。応答の x-from-proxy は、次の節の
                proxy が足したヘッダー。
              </p>
            </>
          }
          source={[`${dir}/api/static/route.ts`, `${dir}/api/echo/route.ts`]}
        >
          <ApiTester />
        </TopicSection>

        <TopicSection
          title="proxy：リクエストを途中で書き換える"
          description={
            <>
              <p>
                <code>src/proxy.ts</code>（Next.js 15 までの middleware）は、ページや API
                を実行する前にリクエストを受け取り、転送したり、ヘッダーを足したりする。
                <a href="/topics/server-entry/old" className="mx-1 text-blue-600 underline">
                  /topics/server-entry/old
                </a>
                を開くと、新しい URL へ転送される。
              </p>
              <p>
                下の時刻は、proxy がリクエストに足したヘッダーを、ページの <code>headers()</code>{" "}
                で読んだもの。描画し直すたびに変わる。proxy
                はすべてのリクエストで動くので、時間のかかるデータの取得には使わない。
              </p>
            </>
          }
          source={[`${dir}/serverEntryProxy.ts`, `${dir}/ProxyHeader.tsx`]}
        >
          <div className="space-y-2">
            <Suspense fallback={<Loading />}>
              <ProxyHeader />
            </Suspense>
            <RefreshButton />
          </div>
        </TopicSection>

        <TopicSection
          title="cookies() と headers()：リクエストの情報を読む"
          description={
            <>
              <p>
                Server Component では、<code>cookies()</code> と <code>headers()</code>{" "}
                でリクエストの cookie とヘッダーを読める。リクエストごとに違う値なので、Cache
                Components では Suspense の中で読む。
              </p>
              <p>
                cookie の書き込みは、描画が始まった後にはできないので、Server Action か Route
                Handler で行う。Server Action で cookie
                を書き換えると、今のページが自動で描画し直される。
              </p>
            </>
          }
          source={[`${dir}/favoriteActions.ts`, `${dir}/RequestInfo.tsx`]}
        >
          <div className="space-y-3">
            <FavoriteForm />
            <Suspense fallback={<Loading />}>
              <RequestInfo />
            </Suspense>
          </div>
        </TopicSection>

        <TopicSection
          title="after()：応答を返した後に処理する"
          description={
            <>
              <p>
                <code>after()</code>{" "}
                に渡した関数は、応答を返し終わった後に実行される。ログや通知など、利用者を待たせる必要のない処理に使う。
              </p>
              <p>
                「注文する」を押すと、すぐに「受け付けた」が表示される。2
                秒ほど待ってから描画し直すと、after で記録した行が増えている。
              </p>
            </>
          }
          source={[`${dir}/orderActions.ts`, `${dir}/OrderLog.tsx`]}
        >
          <div className="space-y-3">
            <div className="flex gap-2">
              <OrderForm />
              <RefreshButton />
            </div>
            <Suspense fallback={<Loading />}>
              <OrderLog />
            </Suspense>
          </div>
        </TopicSection>
      </div>
    </>
  );
}
