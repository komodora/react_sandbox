import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cacheLife } from "next/cache";

import { highlight } from "./highlight";

/**
 * src/app/topics/ からの相対パスで指定したファイルを読み、色付けした HTML を出す。
 * 色付けはサーバーで済ませるので、Shiki はブラウザに送られない
 */
export async function CodeBlock({ path }: { path: string }) {
  "use cache";
  // ソースコードはビルドの後に変わらないので、最も長く使い回す
  cacheLife("max");
  // 読む範囲を src/app/topics に絞り、ビルドがプロジェクト全体をサーバーの出力に含めないようにする
  const code = readFileSync(join(process.cwd(), "src", "app", "topics", path), "utf-8");
  const html = await highlight(code, path.endsWith(".ts") ? "ts" : "tsx");
  return (
    <div
      className="overflow-x-auto rounded border border-gray-200 text-xs leading-relaxed [&_pre]:p-3"
      // Shiki が生成した HTML で、利用者の入力は含まない
      // biome-ignore lint/security/noDangerouslySetInnerHtml: 上のコメントのとおり
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
