import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

/**
 * ReadMore コンポーネント
 * @param children 表示テキスト
 */
export function ReadMore({ children }: { children: ReactNode }) {
  const textDivRef = useRef<HTMLDivElement>(null);
  const [showFull, setShowFull] = useState(false);
  const [isOverflow, setIsOverflow] = useState(false);
  const toggleShowFull = () => {
    setShowFull(!showFull);
  };

  useLayoutEffect(() => {
    const el = textDivRef.current;
    if (el && el.scrollHeight > el.clientHeight) {
      setIsOverflow(true);
    }
  }, []);

  return (
    <>
      <div className={showFull ? "" : "line-clamp-3"} ref={textDivRef}>
        {children}
      </div>
      {isOverflow && (
        <div className="text-right">
          <button type="button" className="text-blue-700 cursor-pointer" onClick={toggleShowFull}>
            {showFull ? "閉じる" : "続きを読む"}
          </button>
        </div>
      )}
    </>
  );
}
