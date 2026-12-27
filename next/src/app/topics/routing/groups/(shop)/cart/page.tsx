import Link from "next/link";

export default function Page() {
  return (
    <div className="mt-2 space-y-2">
      <p>カートのページ（URL は /topics/routing/groups/cart）</p>
      <Link href="/topics/routing/groups/about" className="text-sm text-blue-700 underline">
        about へ
      </Link>
    </div>
  );
}
