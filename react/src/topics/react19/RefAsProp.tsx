import { type Ref, useRef, useState } from "react";

import { Button } from "../../components/Button";

/** React 19 からは forwardRef で包まずに、ref を普通の props として受け取れる */
function TextInput({ ref, placeholder }: { ref?: Ref<HTMLInputElement>; placeholder: string }) {
  return (
    <input
      ref={ref}
      className="rounded border border-gray-300 px-2 py-1"
      placeholder={placeholder}
    />
  );
}

function SizeReporter({ onSize }: { onSize: (width: number) => void }) {
  return (
    <textarea
      className="resize rounded border border-gray-300 p-2"
      defaultValue="右下の角をドラッグして大きさを変える"
      ref={(element) => {
        if (!element) {
          return;
        }
        const observer = new ResizeObserver(() => onSize(Math.round(element.offsetWidth)));
        observer.observe(element);
        // React 19 から、ref のコールバックが後片付けの関数を返せる
        return () => observer.disconnect();
      }}
    />
  );
}

export function RefAsProp() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [width, setWidth] = useState(0);

  return (
    <>
      <div className="flex items-center gap-2">
        <TextInput ref={inputRef} placeholder="TextInput" />
        <Button variant="secondary" onClick={() => inputRef.current?.focus()}>
          フォーカス
        </Button>
      </div>
      <div className="mt-4 flex items-start gap-3">
        <SizeReporter onSize={setWidth} />
        <span className="text-sm text-gray-600">幅: {width}px</span>
      </div>
    </>
  );
}
