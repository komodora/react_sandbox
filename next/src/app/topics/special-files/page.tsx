import { topics } from "@/app/topics";
import { DemoLink } from "@/components/DemoLink";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { BuggyCounter } from "./BuggyCounter";
import { WidgetErrorBoundary } from "./WidgetErrorBoundary";

const dir = "special-files";

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.specialFiles} />
      <div className="space-y-10">
        <TopicSection
          title="loading.tsx：読み込み中の表示をすぐに出す"
          description={
            <>
              <p>
                デモのページは、作るのに 2 秒かかる。同じフォルダに <code>loading.tsx</code>{" "}
                を置くと、移動した直後にその内容が出て、ページができたら差し替わる。
              </p>
              <p>
                loading.tsx は、ページ全体を <code>{"<Suspense>"}</code> で囲み、自分を fallback
                にするのと同じ。ページの中の一部だけを待たせたいときは、Suspense を自分で置く。
              </p>
            </>
          }
          source={[`${dir}/slow/loading.tsx`, `${dir}/slow/page.tsx`]}
        >
          <DemoLink href="/topics/special-files/slow">遅いページを開く</DemoLink>
        </TopicSection>

        <TopicSection
          title="error.tsx：サーバーで起きたエラーを、その範囲だけ差し替える"
          description={
            <>
              <p>
                デモのページは、7
                割の確率でサーバーでの描画中にエラーを投げる。エラーになると、同じフォルダの{" "}
                <code>error.tsx</code> に差し替わる。「もう一度試す」を押すと <code>retry()</code>{" "}
                がサーバーで描画し直すので、何回か押すと成功する。
              </p>
              <p>
                error.tsx は Client Component
                にする。本番ビルドでは、サーバーのエラーの文言は利用者に見せないよう伏せられ、
                <code>error.digest</code> という識別子だけが届く。ルートの layout
                自体のエラーは、error.tsx ではなく <code>global-error.tsx</code> で受け止める。
              </p>
            </>
          }
          source={[`${dir}/flaky/error.tsx`, `${dir}/flaky/page.tsx`]}
        >
          <DemoLink href="/topics/special-files/flaky">エラーが起きやすいページを開く</DemoLink>
        </TopicSection>

        <TopicSection
          title="catchError：ファイルを作らずに、部品の単位でエラーを受け止める"
          description={
            <>
              <p>
                <code>catchError</code> は、error.tsx
                と同じ仕組みのエラーの境界を部品として作る。ボタンを 3
                回押すと中の部品がエラーを投げるが、境界の中だけが差し替わり、ページのほかの部分は残る。
              </p>
              <p>
                自分で書く Error Boundary と違い、<code>notFound()</code> や <code>redirect()</code>{" "}
                が内部で投げる特別なエラーは素通しし、別のページへ移動するとエラーの状態が自動で消える。
              </p>
            </>
          }
          source={`${dir}/WidgetErrorBoundary.tsx`}
        >
          <WidgetErrorBoundary name="カウンター">
            <BuggyCounter />
          </WidgetErrorBoundary>
        </TopicSection>

        <TopicSection
          title="not-found.tsx と notFound()：ないものを 404 として扱う"
          description={
            <>
              <p>
                存在しない商品の ID を開くと、ページの中で <code>notFound()</code>{" "}
                を呼び、いちばん近い <code>not-found.tsx</code> に切り替わる。
              </p>
              <p>
                描画を流し始める前に notFound() を呼べば、レスポンスは 404 になる。このデモのように
                Suspense の中で呼ぶと、外枠を流し始めた後なので状態コードは 200
                のままで、表示だけが切り替わる（検索エンジンには noindex で伝える）。
              </p>
            </>
          }
          source={[`${dir}/items/[id]/page.tsx`, `${dir}/items/[id]/not-found.tsx`]}
        >
          <div className="flex gap-2">
            <DemoLink href="/topics/special-files/items/1">items/1</DemoLink>
            <DemoLink href="/topics/special-files/items/999">items/999</DemoLink>
          </div>
        </TopicSection>

        <TopicSection
          title="forbidden() と unauthorized()：権限がないことを伝える"
          description={
            <>
              <p>
                notFound() と同じように、<code>unauthorized()</code>（401：ログインが必要）と{" "}
                <code>forbidden()</code>（403：権限がない）を呼ぶと、同じフォルダの{" "}
                <code>unauthorized.tsx</code> / <code>forbidden.tsx</code> に切り替わる。
              </p>
              <p>
                まだ実験的な機能なので、<code>next.config.ts</code> で{" "}
                <code>experimental.authInterrupts</code>{" "}
                を有効にしている。本来はログイン情報を見るが、デモでは確かめやすいように URL の{" "}
                <code>?role=</code> で役割を渡している。前の節と同じく Suspense
                の中で呼んでいるので、状態コードは 200 のままになる。
              </p>
            </>
          }
          source={`${dir}/admin/page.tsx`}
        >
          <div className="flex flex-wrap gap-2">
            <DemoLink href="/topics/special-files/admin">role なし</DemoLink>
            <DemoLink href="/topics/special-files/admin?role=guest">role=guest</DemoLink>
            <DemoLink href="/topics/special-files/admin?role=admin">role=admin</DemoLink>
          </div>
        </TopicSection>
      </div>
    </>
  );
}
