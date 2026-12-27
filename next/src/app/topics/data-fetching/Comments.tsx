"use client";

import { use } from "react";

/** サーバーから受け取った Promise を use で読む。解決するまでは、いちばん近い Suspense の fallback が出る */
export function Comments({ commentsPromise }: { commentsPromise: Promise<string[]> }) {
  const comments = use(commentsPromise);
  return (
    <ul className="list-disc pl-6 text-sm">
      {comments.map((comment) => (
        <li key={comment}>{comment}</li>
      ))}
    </ul>
  );
}
