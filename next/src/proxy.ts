import type { NextRequest } from "next/server";

import { serverEntryProxy } from "./app/topics/server-entry/serverEntryProxy";

export function proxy(request: NextRequest) {
  return serverEntryProxy(request);
}

// 勉強ネタのページだけで動かす。ほかのページや静的ファイルには関わらない
export const config = {
  matcher: "/topics/server-entry/:path*",
};
