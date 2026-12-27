import { Code } from "lucide-react";
import type { ReactNode } from "react";

import { CodeBlock } from "../CodeBlock";

type Props = {
  title: string;
  /** 何を確かめるデモか、どこを見ればよいか */
  description: ReactNode;
  /** 見せるファイル（src/app/topics/ からの相対パス）。ルーティングのネタのように、置き方が大事なときは複数渡す */
  source?: string | string[];
  children: ReactNode;
};

/** 見出しに出すパス。ネタのフォルダより下だけを出し、ファイルの置き方が分かるようにする */
function displayPath(path: string) {
  return path.replace(/^[^/]+\//, "");
}

function SourceFiles({ paths }: { paths: string[] }) {
  return (
    <div className="space-y-3">
      {paths.map((path) => (
        <div key={path}>
          <p className="mb-1 flex items-center gap-1 font-mono text-xs text-gray-600">
            <Code size={14} aria-hidden />
            {displayPath(path)}
          </p>
          <CodeBlock path={path} />
        </div>
      ))}
    </div>
  );
}

/**
 * 勉強ネタの 1 節。本文が広いときはデモの右にコードを並べ、狭いときはデモの下で開閉する。
 * Server Component なので幅を測れない。どちらに出すかは CSS のコンテナクエリ（@side）で切り替え、
 * コードは両方の場所に描画しておく
 */
export function TopicSection({ title, description, source, children }: Props) {
  const paths = source === undefined ? [] : [source].flat();
  const hasSource = paths.length > 0;

  return (
    <section
      className={hasSource ? "@side:grid @side:grid-cols-2 @side:items-start @side:gap-6" : ""}
    >
      <div className="max-w-3xl min-w-0 @side:max-w-none">
        <h2 className="border-b border-gray-200 pb-1 text-xl font-bold">{title}</h2>
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700">{description}</div>
        <div className="mt-4 rounded-lg border border-gray-300 bg-gray-50 p-4">{children}</div>
        {hasSource && (
          <details className="mt-2 @side:hidden">
            <summary className="flex cursor-pointer items-center gap-1 text-sm text-blue-700">
              <Code size={16} aria-hidden />
              コードを見る（{paths.map((path) => path.split("/").pop()).join("、")}）
            </summary>
            <div className="mt-2">
              <SourceFiles paths={paths} />
            </div>
          </details>
        )}
      </div>
      {hasSource && (
        <aside className="sticky top-4 hidden max-h-[calc(100vh-2rem)] overflow-y-auto @side:block">
          <SourceFiles paths={paths} />
        </aside>
      )}
    </section>
  );
}
