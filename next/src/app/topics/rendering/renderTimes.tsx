import { cacheLife } from "next/cache";
import { connection } from "next/server";

function format(date: Date) {
  return date.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
}

/** 一度作ったら使い回す時刻。本番ではビルドした時刻になる */
export async function BuiltAt() {
  "use cache";
  cacheLife("max");
  return <p>前もって作った部分: {format(new Date())}</p>;
}

/** リクエストのたびに作る時刻 */
export async function RequestedAt() {
  await connection();
  return <p>リクエストのたびに作る部分: {format(new Date())}</p>;
}
