"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div role="dialog" aria-modal className="w-96 rounded-lg bg-white p-4 shadow-lg">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-gray-600">モーダル（URL は写真のページ）</span>
          {/* 履歴を 1 つ戻すと、URL がギャラリーに戻り、スロットが default.tsx に戻ってモーダルが消える */}
          <button type="button" aria-label="閉じる" onClick={() => router.back()}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
