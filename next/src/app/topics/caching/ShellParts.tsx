import { cacheLife } from "next/cache";
import { connection } from "next/server";

import { wait } from "@/lib/wait";

import { formatTime } from "./time";

/** 静的：ビルド時に作られ、外枠（静的シェル）にそのまま入る */
export function StaticPart() {
  return <p className="rounded bg-white px-2 py-1 text-sm">静的: いつも同じ内容</p>;
}

/** キャッシュ："use cache" の結果も、外枠に入る */
export async function CachedPart() {
  "use cache";
  cacheLife("hours");
  await wait(1000);
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      キャッシュ: {formatTime(new Date())} に作った
    </p>
  );
}

/** 動的：外枠には Suspense の fallback だけが入り、中身はリクエストのたびに流れてくる */
export async function DynamicPart() {
  await connection();
  await wait(1000);
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">動的: {formatTime(new Date())} に作った</p>
  );
}
