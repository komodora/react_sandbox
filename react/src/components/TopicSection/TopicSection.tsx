import { Code } from "lucide-react";
import { type ReactNode, Suspense, useState } from "react";

import { CodeBlock } from "../CodeBlock";

type Props = {
  title: string;
  /** 何を確かめるデモか、どこを見ればよいか */
  description: ReactNode;
  /** デモのソースコード。渡すと、デモの下で開閉して見られる */
  source?: { fileName: string; code: string };
  children: ReactNode;
};

/** 勉強ネタの 1 節。説明文の下に、動かして確かめるデモを枠で囲んで置く */
export function TopicSection({ title, description, source, children }: Props) {
  const [isSourceOpen, setIsSourceOpen] = useState(false);

  return (
    <section>
      <h2 className="border-b border-gray-200 pb-1 text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700">{description}</div>
      <div className="mt-4 rounded-lg border border-gray-300 bg-gray-50 p-4">{children}</div>
      {source && (
        <details className="mt-2" onToggle={(event) => setIsSourceOpen(event.currentTarget.open)}>
          <summary className="flex cursor-pointer items-center gap-1 text-sm text-blue-700">
            <Code size={16} aria-hidden />
            コードを見る（{source.fileName}）
          </summary>
          {/* 閉じている間は色付けしない。ページ内のすべての節を一度に色付けすると重いため */}
          {isSourceOpen && (
            <div className="mt-2">
              <Suspense fallback={<p className="text-sm text-gray-500">色付け中…</p>}>
                <CodeBlock code={source.code} />
              </Suspense>
            </div>
          )}
        </details>
      )}
    </section>
  );
}
