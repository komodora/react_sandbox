import { BackLink } from "@/components/DemoLink";

export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      <div className="rounded-lg border-4 border-teal-300 bg-teal-50 p-4">
        <p className="text-sm font-bold text-teal-800">(info) の layout</p>
        {children}
      </div>
    </div>
  );
}
