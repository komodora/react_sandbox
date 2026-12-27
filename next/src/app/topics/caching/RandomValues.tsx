import { cacheLife, io } from "next/cache";

/** 乱数は、全員で 1 つの値を使い回すか、リクエストごとに作るかを明示する必要がある */

export async function SharedRandom() {
  "use cache";
  cacheLife("hours");
  // キャッシュした値を、全員で使い回す
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">全員で同じ乱数: {Math.random().toFixed(6)}</p>
  );
}

export async function PerRequestRandom() {
  // ここから下は事前描画しない。リクエストのたびに作る
  await io();
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      リクエストごとの乱数: {Math.random().toFixed(6)}
    </p>
  );
}
