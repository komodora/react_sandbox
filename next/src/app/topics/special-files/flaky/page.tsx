import { connection } from "next/server";
import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

async function FlakyContent() {
  await connection();
  // 7 割の確率で、サーバーでの描画中にエラーを投げる
  if (Math.random() < 0.7) {
    throw new Error("サーバーでの描画中にエラーが起きた");
  }
  return <p className="text-green-700">今回は描画に成功した</p>;
}

export default function Page() {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/special-files">特別なファイルに戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <FlakyContent />
      </Suspense>
    </div>
  );
}
