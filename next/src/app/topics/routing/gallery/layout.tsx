import { BackLink } from "@/components/DemoLink";

// @modal フォルダは URL に出ない「スロット」で、layout の props に modal として渡される
export default function Layout({ children, modal }: LayoutProps<"/topics/routing/gallery">) {
  return (
    <div className="max-w-3xl space-y-3">
      <BackLink href="/topics/routing">ルーティングに戻る</BackLink>
      {children}
      {modal}
    </div>
  );
}
