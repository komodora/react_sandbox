import { cacheLife } from "next/cache";

/** "use cache" はハンドラーの本体に直接書けないので、関数に切り出す */
async function getBuiltAt() {
  "use cache";
  cacheLife("max");
  return new Date().toISOString();
}

// リクエストの情報を読まないので、ビルド時に作った応答を返し続ける
export async function GET() {
  return Response.json({ message: "ビルド時に作った応答", builtAt: await getBuiltAt() });
}
