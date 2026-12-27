import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Next Sandbox",
  description: "Next.js の機能を試す学習用アプリ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body className="mx-auto max-w-3xl p-8">{children}</body>
    </html>
  );
}
