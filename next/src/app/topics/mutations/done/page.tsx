import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

async function Greeting({
  searchParams,
}: Pick<PageProps<"/topics/mutations/done">, "searchParams">) {
  const { name } = await searchParams;
  return <p className="text-lg">{typeof name === "string" ? name : "名無し"} さん、登録できた</p>;
}

export default function Page({ searchParams }: PageProps<"/topics/mutations/done">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/mutations">更新と再検証に戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
        <Greeting searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
