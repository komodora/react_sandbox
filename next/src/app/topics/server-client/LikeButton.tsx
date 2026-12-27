"use client";

import { useState } from "react";

/** Client Component。state やイベントハンドラを使うので、ブラウザでも動く必要がある */
export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <div className="rounded border border-gray-200 bg-white p-3 text-sm">
      <p className="font-bold">Client Component</p>
      <button
        type="button"
        className="mt-1 rounded bg-pink-500 px-3 py-1 text-white"
        onClick={() => setLikes(likes + 1)}
      >
        いいね {likes}
      </button>
    </div>
  );
}
