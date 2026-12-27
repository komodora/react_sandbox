import { connection } from "next/server";

import { BackLink } from "@/components/DemoLink";
import { wait } from "@/lib/wait";

// このページは静的な外枠を持たず、全体がそろうまで遷移を待たせる。そのことを明示して検証から外す
export const instant = false;

export default async function Page() {
  await connection();
  await wait(1500);
  return (
    <div className="space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      <p>1.5 秒かけて作ったページ</p>
    </div>
  );
}
