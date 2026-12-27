"use client";

import { RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

/** ページを読み込み直さずに、Server Component だけをサーバーで描画し直す */
export function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={isPending}
      className="inline-flex items-center gap-1 rounded bg-gray-700 px-3 py-1 text-sm text-white disabled:opacity-50"
      onClick={() => startTransition(() => router.refresh())}
    >
      <RotateCw size={14} aria-hidden />
      {isPending ? "描画し直し中…" : "サーバーで描画し直す"}
    </button>
  );
}
