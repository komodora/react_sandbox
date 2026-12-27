import { headers } from "next/headers";

/** proxy が足したリクエストヘッダーを読む */
export async function ProxyHeader() {
  const proxyTime = (await headers()).get("x-proxy-time");
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      x-proxy-time: {proxyTime ?? "（proxy を通っていない）"}
    </p>
  );
}
