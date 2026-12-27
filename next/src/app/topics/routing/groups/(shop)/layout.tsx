import { BackLink } from "@/components/DemoLink";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      <div className="rounded-lg border-4 border-orange-300 bg-orange-50 p-4">
        <p className="text-sm font-bold text-orange-800">(shop) の layout</p>
        {children}
      </div>
    </div>
  );
}
