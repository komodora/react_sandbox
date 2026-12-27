import { use } from "react";

import { highlight } from "./highlight";

/** TypeScript（TSX）のコードを色付けして表示する。色付けが終わるまでは中断するので、Suspense で囲んで使う */
export function CodeBlock({ code }: { code: string }) {
  const html = use(highlight(code));
  return (
    <div
      className="overflow-x-auto rounded border border-gray-200 text-xs leading-relaxed [&_pre]:p-3"
      // Shiki が生成した HTML で、利用者の入力は含まない
      // biome-ignore lint/security/noDangerouslySetInnerHtml: 上のコメントのとおり
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
