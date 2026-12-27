import { BackLink } from "@/components/DemoLink";

export default function Layout({ children }: LayoutProps<"/topics/rendering/kinds">) {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/rendering">描画の方式に戻る</BackLink>
      <div className="space-y-1 rounded border border-gray-200 bg-gray-50 p-4 text-sm">
        {children}
      </div>
      <p className="text-xs text-gray-500">再読み込みして、どちらの時刻が変わるかを確かめる</p>
    </div>
  );
}
