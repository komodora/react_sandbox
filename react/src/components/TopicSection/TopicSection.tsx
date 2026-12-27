import { Code } from "lucide-react";
import { type ReactNode, Suspense, useRef, useState } from "react";

import { CodeBlock } from "../CodeBlock";
import { useElementWidth } from "./useElementWidth";

/**
 * 節の幅がこれ以上なら、コードをデモの右に並べる。左右がそれぞれ 556px ほどになり、デモの中の 2 列も収まる。
 * 画面の幅ではなく節の幅で決めるのは、サイドバーの開閉で本文の幅が変わるため
 */
const SIDE_BY_SIDE_MIN_WIDTH = 1136;

type Source = { fileName: string; code: string };

type Props = {
  title: string;
  /** 何を確かめるデモか、どこを見ればよいか */
  description: ReactNode;
  /** デモのソースコード。画面が広いときはデモの右に、狭いときはデモの下で開閉して見られる */
  source?: Source;
  children: ReactNode;
};

function HighlightedCode({ code }: { code: string }) {
  return (
    <Suspense fallback={<p className="text-sm text-gray-500">色付け中…</p>}>
      <CodeBlock code={code} />
    </Suspense>
  );
}

function CollapsibleSource({ source }: { source: Source }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details className="mt-2" onToggle={(event) => setIsOpen(event.currentTarget.open)}>
      <summary className="flex cursor-pointer items-center gap-1 text-sm text-blue-700">
        <Code size={16} aria-hidden />
        コードを見る（{source.fileName}）
      </summary>
      {/* 閉じている間は色付けしない。ページ内のすべての節を一度に色付けすると重いため */}
      {isOpen && (
        <div className="mt-2">
          <HighlightedCode code={source.code} />
        </div>
      )}
    </details>
  );
}

function SideSource({ source }: { source: Source }) {
  return (
    <aside className="sticky top-4 flex max-h-[calc(100vh-2rem)] flex-col">
      <p className="mb-1 flex items-center gap-1 text-sm text-gray-600">
        <Code size={16} aria-hidden />
        {source.fileName}
      </p>
      <div className="min-h-0 overflow-y-auto">
        <HighlightedCode code={source.code} />
      </div>
    </aside>
  );
}

/** 勉強ネタの 1 節。説明文の下に、動かして確かめるデモを枠で囲んで置く */
export function TopicSection({ title, description, source, children }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const isWide = useElementWidth(sectionRef) >= SIDE_BY_SIDE_MIN_WIDTH;
  const showsSideSource = source !== undefined && isWide;

  return (
    <section
      ref={sectionRef}
      className={showsSideSource ? "grid grid-cols-2 items-start gap-6" : undefined}
    >
      {/* コードを下に出すときは、読みやすさのため本文の幅を抑える */}
      <div className={showsSideSource ? "min-w-0" : "max-w-3xl"}>
        <h2 className="border-b border-gray-200 pb-1 text-xl font-bold">{title}</h2>
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700">{description}</div>
        <div className="mt-4 rounded-lg border border-gray-300 bg-gray-50 p-4">{children}</div>
        {source && !isWide && <CollapsibleSource source={source} />}
      </div>
      {showsSideSource && <SideSource source={source} />}
    </section>
  );
}
