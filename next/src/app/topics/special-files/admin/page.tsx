import { forbidden, unauthorized } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/components/DemoLink";

/** 本来はログイン情報（cookie など）を見る。ここでは確かめやすいように ?role= で役割を渡す */
async function AdminContent({
  searchParams,
}: Pick<PageProps<"/topics/special-files/admin">, "searchParams">) {
  const { role } = await searchParams;
  if (role === undefined) {
    // ログインしていない：401。unauthorized.tsx が出る
    unauthorized();
  }
  if (role !== "admin") {
    // ログインはしているが権限がない：403。forbidden.tsx が出る
    forbidden();
  }
  return <p className="text-green-700">管理者だけが見られる内容</p>;
}

export default function Page({ searchParams }: PageProps<"/topics/special-files/admin">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/special-files">特別なファイルに戻る</BackLink>
      <Suspense fallback={<p className="text-gray-500">確認中…</p>}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
