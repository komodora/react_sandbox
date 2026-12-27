"use client";

import { useState } from "react";

/** 押した回数と入力した文字を state に持つ。layout と template のどちらに置いたかで、残るか消えるかが変わる */
export function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  return (
    <div className="flex items-center gap-2 rounded border border-gray-200 bg-white p-2 text-sm">
      <span className="w-28 font-bold">{label}</span>
      <button
        type="button"
        className="rounded bg-blue-600 px-2 py-0.5 text-white"
        onClick={() => setCount(count + 1)}
      >
        count: {count}
      </button>
      <input
        className="rounded border border-gray-300 px-2 py-0.5"
        placeholder="何か入力"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  );
}
