import { cacheLife } from "next/cache";
import { connection } from "next/server";

import { formatTime } from "./time";

export async function UncachedTime() {
  // リクエストのたびに作る
  await connection();
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">キャッシュなし: {formatTime(new Date())}</p>
  );
}

export async function CachedTime() {
  "use cache";
  // 一度作った結果を 1 時間使い回す
  cacheLife("hours");
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">"use cache": {formatTime(new Date())}</p>
  );
}
