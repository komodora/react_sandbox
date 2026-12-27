import { BackLink } from "@/components/DemoLink";

export default function Page() {
  return (
    <div className="space-y-3">
      <BackLink href="/topics/server-entry">サーバーの入り口に戻る</BackLink>
      <p className="text-lg">/topics/server-entry/old から、proxy で転送されてきた</p>
    </div>
  );
}
