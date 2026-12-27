import { useEffect, useRef } from "react";

/**
 * 置いたコンポーネントが何回コミットされたかを表示する。
 * 親が描画されるたびに、この部品も一緒に描画される。
 */
export function RenderCount({ label = "描画" }: { label?: string }) {
  const countRef = useRef(0);
  const lastRenderRef = useRef<object>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  // 描画のたびに新しいオブジェクトを作り、どの描画のコミットかを見分ける目印にする
  const thisRender = {};

  useEffect(() => {
    // useState で数を持つと、数えるための再描画が無限に続く。そのため DOM に直接書く。
    // StrictMode は開発時に Effect を 2 回実行するので、同じ描画のコミットは 1 回とだけ数える
    if (lastRenderRef.current === thisRender) {
      return;
    }
    lastRenderRef.current = thisRender;
    countRef.current += 1;
    if (textRef.current) {
      textRef.current.textContent = String(countRef.current);
    }
  });

  return (
    <span className="inline-block rounded bg-amber-100 px-2 py-0.5 font-mono text-xs text-amber-900">
      {label} <span ref={textRef}>0</span> 回
    </span>
  );
}
