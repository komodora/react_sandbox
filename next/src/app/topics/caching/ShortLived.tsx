import { cacheLife } from "next/cache";

import { formatTime } from "./time";

export async function ShortLived() {
  "use cache";
  cacheLife({
    // ブラウザは、取得してから 30 秒はサーバーに問い合わせずに使う
    stale: 30,
    // 作ってから 10 秒たつと古い扱いになり、次のリクエストで裏で作り直す
    revalidate: 10,
    // 5 分間リクエストがなければ捨てる
    expire: 300,
  });
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      10 秒で古くなるキャッシュ: {formatTime(new Date())}
    </p>
  );
}
