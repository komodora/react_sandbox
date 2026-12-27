import { connection } from "next/server";
import { Suspense } from "react";

import { getComments, getPost } from "@/lib/fakeDb";

import { Comments } from "./Comments";

export async function PostWithComments() {
  await connection();
  // コメントの取得を始めるが、await しない。Promise のまま Client Component に渡す
  const commentsPromise = getComments();
  const post = await getPost();
  return (
    <article className="space-y-2 rounded bg-white p-3">
      <h3 className="font-bold">{post.title}</h3>
      <p className="text-sm">{post.body}</p>
      <Suspense fallback={<p className="text-sm text-gray-500">コメントを読み込み中…</p>}>
        <Comments commentsPromise={commentsPromise} />
      </Suspense>
    </article>
  );
}
