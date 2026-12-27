import { BackLink } from "@/components/DemoLink";

import { Counter } from "./Counter";

export default function Layout({ children }: LayoutProps<"/topics/routing/layout-template">) {
  return (
    <div className="max-w-3xl space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      {/* layout はページを移動しても作り直されないので、この Counter の state は残る */}
      <Counter label="layout の中" />
      {children}
    </div>
  );
}
