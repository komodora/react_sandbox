import { Suspense } from "react";

import { BuiltAt, RequestedAt } from "../../renderTimes";

// Suspense の外はビルド時に作り、中だけをリクエストのたびに作る（◐ Partial Prerender）
export default function Page() {
  return (
    <>
      <BuiltAt />
      <Suspense fallback={<p>読み込み中…</p>}>
        <RequestedAt />
      </Suspense>
    </>
  );
}
