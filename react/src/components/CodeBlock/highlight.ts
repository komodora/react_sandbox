import type { HighlighterCore } from "shiki/core";

let highlighterPromise: Promise<HighlighterCore> | null = null;

/** Shiki の本体、言語、テーマは、初めてコードを開いたときに読み込む。ページを開いた時点の読み込みを軽くするため */
function getHighlighter() {
  highlighterPromise ??= (async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
    ]);
    return createHighlighterCore({
      langs: [import("@shikijs/langs/tsx")],
      themes: [import("@shikijs/themes/github-light")],
      // WebAssembly 版のエンジンは 400KB 以上あるので、JavaScript 版を使う
      engine: createJavaScriptRegexEngine(),
    });
  })();
  return highlighterPromise;
}

// use() に渡す Promise は、同じコードに対して同じものを返す必要がある
const cache = new Map<string, Promise<string>>();

export function highlight(code: string) {
  let html = cache.get(code);
  if (!html) {
    html = getHighlighter().then((highlighter) =>
      highlighter.codeToHtml(code, { lang: "tsx", theme: "github-light" }),
    );
    cache.set(code, html);
  }
  return html;
}
