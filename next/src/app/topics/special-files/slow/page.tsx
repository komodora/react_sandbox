import { connection } from "next/server";

import { BackLink } from "@/components/DemoLink";
import { wait } from "@/lib/wait";

// 同じフォルダの loading.tsx が、このページ全体を Suspense で囲む。待っている間は loading.tsx が出る
export default async function Page() {
  await connection();
  await wait(2000);
  return (
    <div className="space-y-3">
      <BackLink href="/topics/special-files">特別なファイルに戻る</BackLink>
      <p>2 秒かけて作ったページ</p>
    </div>
  );
}
