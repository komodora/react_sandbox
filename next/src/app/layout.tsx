import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Sidebar } from "@/components/Sidebar";

import { topicList } from "./topics";

export const metadata: Metadata = {
  title: "Next Sandbox",
  description: "Next.js の機能を試す学習用アプリ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen">
        <Sidebar topics={topicList} />
        <main className="@container min-w-0 flex-1 p-8">{children}</main>
      </body>
    </html>
  );
}
