"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useId, useState } from "react";

import type { Topic } from "@/app/topics";

const toggleClassName = "rounded p-1 text-gray-600 hover:bg-gray-100";

function TopicLink({ topic, isActive }: { topic: Topic; isActive: boolean }) {
  return (
    <Link
      href={topic.href}
      className={`block rounded px-3 py-1.5 text-sm ${isActive ? "bg-blue-100 font-bold text-blue-900" : "hover:bg-gray-100"}`}
    >
      {topic.title}
    </Link>
  );
}

function ActiveAwareTopicLink({ topic }: { topic: Topic }) {
  const pathname = usePathname();
  // ネタの中のデモ（/topics/routing/... など）を開いているときも、そのネタを選択中にする
  const isActive = pathname === topic.href || pathname.startsWith(`${topic.href}/`);
  return <TopicLink topic={topic} isActive={isActive} />;
}

export function Sidebar({ topics }: { topics: Topic[] }) {
  const [isOpen, setIsOpen] = useState(true);
  const navId = useId();

  return (
    <>
      {!isOpen && (
        <div className="w-12 shrink-0 pt-4 pl-3">
          <button
            type="button"
            aria-label="サイドバーを開く"
            aria-expanded={false}
            aria-controls={navId}
            className={`sticky top-4 border border-gray-200 bg-white ${toggleClassName}`}
            onClick={() => setIsOpen(true)}
          >
            <PanelLeftOpen size={18} aria-hidden />
          </button>
        </div>
      )}
      {/* 閉じても DOM には残し、開くボタンの aria-controls が指す先をなくさない */}
      <nav id={navId} hidden={!isOpen} className="w-60 shrink-0 border-r border-gray-200 p-4">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold">
            Next Sandbox
          </Link>
          <button
            type="button"
            aria-label="サイドバーを閉じる"
            aria-expanded
            aria-controls={navId}
            className={toggleClassName}
            onClick={() => setIsOpen(false)}
          >
            <PanelLeftClose size={18} aria-hidden />
          </button>
        </div>
        <ul className="space-y-1">
          {topics.map((topic) => (
            <li key={topic.href}>
              {/* URL が実行時まで決まらないページもあるので、事前描画では選択なしの見た目にしておく */}
              <Suspense fallback={<TopicLink topic={topic} isActive={false} />}>
                <ActiveAwareTopicLink topic={topic} />
              </Suspense>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
