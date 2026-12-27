"use client";

import { useState } from "react";

export function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 3) {
    throw new Error("count が 3 になった");
  }
  return (
    <button
      type="button"
      className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
      onClick={() => setCount(count + 1)}
    >
      count: {count}（3 で壊れる）
    </button>
  );
}
