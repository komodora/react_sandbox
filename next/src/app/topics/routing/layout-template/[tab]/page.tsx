import Link from "next/link";
import { Suspense } from "react";

const tabs = ["a", "b", "c"] as const;

// URL に入る値を前もって列挙しておくと、すべてビルド時に静的なページとして作られる
export function generateStaticParams() {
  return tabs.map((tab) => ({ tab }));
}

async function Tabs({
  params,
}: Pick<PageProps<"/topics/routing/layout-template/[tab]">, "params">) {
  const { tab } = await params;
  return (
    <div className="space-y-2">
      <nav className="flex gap-2">
        {tabs.map((t) => (
          <Link
            key={t}
            href={`/topics/routing/layout-template/${t}`}
            className={`rounded px-3 py-1 text-sm ${t === tab ? "bg-blue-600 text-white" : "bg-gray-100"}`}
          >
            ページ {t.toUpperCase()}
          </Link>
        ))}
      </nav>
      <p className="text-sm">ページ {tab.toUpperCase()} を表示中</p>
    </div>
  );
}

export default function Page({ params }: PageProps<"/topics/routing/layout-template/[tab]">) {
  // params は URL ごとに違うデータなので Suspense の内側で読み、ページの外枠をタブ間で使い回す
  return (
    <Suspense fallback={<div className="h-16" />}>
      <Tabs params={params} />
    </Suspense>
  );
}
