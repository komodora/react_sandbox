import { type NextRequest, NextResponse } from "next/server";

/**
 * src/proxy.ts から呼ぶ。どの URL で動かすか（matcher）は、静的に読み取れるよう src/proxy.ts に書く必要がある。
 * ページを描画する前に、すべてのリクエストがここを通る
 */
export function serverEntryProxy(request: NextRequest) {
  // 古い URL を、新しい URL へ転送する
  if (request.nextUrl.pathname === "/topics/server-entry/old") {
    return NextResponse.redirect(new URL("/topics/server-entry/moved", request.url));
  }

  // サーバー側へ渡すリクエストに、ヘッダーを足す。ページの headers() で読める
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-proxy-time", new Date().toISOString());
  const response = NextResponse.next({ request: { headers: requestHeaders } });

  // ブラウザへ返す応答にも、ヘッダーを足せる
  response.headers.set("x-from-proxy", "yes");
  return response;
}
