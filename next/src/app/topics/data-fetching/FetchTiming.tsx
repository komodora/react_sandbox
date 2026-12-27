import { connection } from "next/server";

import { getUser, getUserPosts } from "@/lib/fakeDb";

function Result({ label, ms, count }: { label: string; ms: number; count: number }) {
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      {label}: {Math.round(ms)}ms（投稿 {count} 件）
    </p>
  );
}

export async function SequentialFetch() {
  await connection();
  const start = performance.now();
  // 前の取得が終わるのを待ってから次を始める（ウォーターフォール）
  const user = await getUser("1");
  const posts = await getUserPosts(user.id);
  return <Result label="順番に取得" ms={performance.now() - start} count={posts.length} />;
}

export async function ParallelFetch() {
  await connection();
  const start = performance.now();
  // 互いに依存しない取得は、同時に始めて両方を待つ
  const [, posts] = await Promise.all([getUser("1"), getUserPosts("1")]);
  return <Result label="同時に取得" ms={performance.now() - start} count={posts.length} />;
}
