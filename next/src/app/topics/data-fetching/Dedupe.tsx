import { connection } from "next/server";
import { cache } from "react";

import { getUser } from "@/lib/fakeDb";

// cache で包んだ関数は、1 つのリクエストの中で同じ引数なら 1 回しか実行されない
const callCounts = cache(() => ({ plain: 0, cached: 0 }));

async function getUserPlain(id: string) {
  callCounts().plain++;
  return getUser(id);
}

const getUserCached = cache(async (id: string) => {
  callCounts().cached++;
  return getUser(id);
});

/** ヘッダーとサイドバーの 2 か所で、同じユーザーを取得するつもりで 2 回ずつ呼ぶ */
export async function Dedupe() {
  await connection();
  await Promise.all([getUserPlain("1"), getUserPlain("1")]);
  await Promise.all([getUserCached("1"), getUserCached("1")]);
  const counts = callCounts();
  return (
    <ul className="space-y-1 text-sm">
      <li className="rounded bg-white px-2 py-1">そのまま呼ぶ: 取得 {counts.plain} 回</li>
      <li className="rounded bg-white px-2 py-1">React.cache で包む: 取得 {counts.cached} 回</li>
    </ul>
  );
}
