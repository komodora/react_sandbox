import { use } from "react";

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// 同じ取得には同じ Promise を返す。描画のたびに Promise を作ると、use がいつまでも解決を待ってしまう
const cache = new Map<string, Promise<string>>();
export function load(key: string, ms: number) {
  let promise = cache.get(key);
  if (!promise) {
    promise = wait(ms).then(() => `${key}（${ms}ms）`);
    cache.set(key, promise);
  }
  return promise;
}

export function Loaded({ name, ms }: { name: string; ms: number }) {
  const text = use(load(name, ms));
  return <p className="rounded bg-white px-2 py-1">{text}</p>;
}

export function Fallback({ children }: { children: string }) {
  return <p className="rounded bg-gray-200 px-2 py-1 text-gray-500">{children}</p>;
}
