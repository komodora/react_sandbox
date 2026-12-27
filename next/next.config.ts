import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 の推奨の形。データの取得は既定で動的になり、何をキャッシュするかを "use cache" で選ぶ
  cacheComponents: true,
  partialPrefetching: true,
  // Link の href や PageProps の型を、実際にあるルートから作る
  typedRoutes: true,
  experimental: {
    // forbidden() と unauthorized() を使えるようにする
    authInterrupts: true,
  },
};

export default nextConfig;
