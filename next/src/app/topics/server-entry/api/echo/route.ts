import type { NextRequest } from "next/server";

// リクエストの URL を読むので、リクエストのたびに実行される
export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") ?? "名無し";
  return Response.json({ message: `こんにちは、${name} さん`, at: new Date().toISOString() });
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json();
  return Response.json({ received: body }, { status: 201 });
}
