"use client";

import Script from "next/script";
import { useState } from "react";

declare global {
  interface Window {
    demoScript?: { loadedAt: string };
  }
}

export function ScriptDemo() {
  const [loadedAt, setLoadedAt] = useState<string | null>(null);
  return (
    <>
      {/* lazyOnload: ページの読み込みが終わり、ブラウザの手が空いてから読み込む */}
      <Script
        src="/demo-script.js"
        strategy="lazyOnload"
        onLoad={() => setLoadedAt(window.demoScript?.loadedAt ?? null)}
      />
      <p className="text-sm">
        {loadedAt ? `スクリプトを ${loadedAt} に読み込んだ` : "スクリプトはまだ読み込まれていない"}
      </p>
    </>
  );
}
