import Link from "next/link";

export default function Page() {
  return (
    <div className="mt-2 space-y-2">
      <p>このサイトについてのページ（URL は /topics/routing/groups/about）</p>
      <Link href="/topics/routing/groups/cart" className="text-sm text-blue-700 underline">
        cart へ
      </Link>
    </div>
  );
}
