"use client";

import dynamic from "next/dynamic";

// サーバーでは描画せず、ブラウザでコードを読み込んでから描画する
const WindowSize = dynamic(() => import("./WindowSize"), {
  ssr: false,
  loading: () => <p className="text-sm text-gray-500">ブラウザで読み込み中…</p>,
});

export function LazyWindowSize() {
  return <WindowSize />;
}
