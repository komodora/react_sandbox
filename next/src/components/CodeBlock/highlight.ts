import { createHighlighter } from "shiki";

// 言語とテーマの読み込みは重いので、サーバーのプロセスで 1 回だけにする
const highlighterPromise = createHighlighter({ langs: ["tsx", "ts"], themes: ["github-light"] });

export async function highlight(code: string, lang: "tsx" | "ts") {
  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(code, { lang, theme: "github-light" });
}
