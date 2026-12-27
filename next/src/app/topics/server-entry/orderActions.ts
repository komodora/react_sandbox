"use server";

import { refresh } from "next/cache";
import { after } from "next/server";

import { logStore } from "@/lib/memoryStore";
import { wait } from "@/lib/wait";

function now() {
  return new Date().toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo" });
}

export async function placeOrder() {
  await logStore.add(`${now()} 注文を受け付けた`);

  // 応答を返し終わった後に実行する。利用者を待たせたくない処理（ログ、通知など）に使う
  after(async () => {
    await wait(2000);
    await logStore.add(`${now()} after: 確認メールを送った（ふり）`);
  });

  refresh();
}
