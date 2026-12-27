"use client";

import { type ReactNode, useState } from "react";

/** 開閉の state だけを持つ Client Component。中身は children として外から受け取る */
export function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded border border-gray-200 bg-white p-3 text-sm">
      <button type="button" className="font-bold text-blue-700" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "▼" : "▶"} {title}
      </button>
      {isOpen && <div className="mt-2">{children}</div>}
    </div>
  );
}
