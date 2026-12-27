import "server-only";

// このモジュールを Client Component から import すると、ビルドがエラーで止まる
const apiKey = "demo-key-0123456789";

/** サーバーでだけ使う秘密の値。ブラウザには、伏せた形だけを渡す */
export function maskedApiKey() {
  return `${apiKey.slice(0, 8)}${"*".repeat(apiKey.length - 8)}`;
}
