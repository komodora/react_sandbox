import { cookies, headers } from "next/headers";

import { clearFavorite, setFavorite } from "./favoriteActions";

/** リクエストの cookie とヘッダーを読む。リクエストごとに違うので、Suspense の中で使う */
export async function RequestInfo() {
  const favorite = (await cookies()).get("favorite")?.value;
  const headerList = await headers();
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
      <dt className="text-gray-500">cookie: favorite</dt>
      <dd>{favorite ?? "（未設定）"}</dd>
      <dt className="text-gray-500">accept-language</dt>
      <dd className="break-all">{headerList.get("accept-language")}</dd>
      <dt className="text-gray-500">user-agent</dt>
      <dd className="break-all">{headerList.get("user-agent")}</dd>
    </dl>
  );
}

export function FavoriteForm() {
  return (
    <div className="flex gap-2">
      {["りんご", "みかん"].map((fruit) => (
        <form key={fruit} action={setFavorite}>
          <input type="hidden" name="favorite" value={fruit} />
          <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
            {fruit}を保存
          </button>
        </form>
      ))}
      <form action={clearFavorite}>
        <button type="submit" className="rounded bg-gray-200 px-3 py-1 text-sm">
          消す
        </button>
      </form>
    </div>
  );
}
