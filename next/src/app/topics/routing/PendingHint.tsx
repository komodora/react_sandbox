"use client";

import { useLinkStatus } from "next/link";

/** 親の Link の遷移を待っている間だけ表示する。大きさは変えず、透明度だけを切り替えて画面のずれを防ぐ */
export function PendingHint() {
  const { pending } = useLinkStatus();
  return (
    <span className={`ml-2 text-xs transition-opacity ${pending ? "opacity-100" : "opacity-0"}`}>
      移動中…
    </span>
  );
}
