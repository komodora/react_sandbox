import { type Ref, useRef, useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./RefAsPropSection.tsx?raw";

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

export function RefAsPropSection() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [width, setWidth] = useState(0);

  return (
    <TopicSection
      source={{ fileName: "RefAsPropSection.tsx", code: sourceCode }}
      title="ref を props として渡す、ref のコールバックの後片付け"
      description={
        <>
          <p>
            <code>TextInput</code> は <code>forwardRef</code> を使わず、<code>ref</code> を他の
            props と同じように受け取って input に渡している。親はその ref で input
            にフォーカスできる。
          </p>
          <p>
            ref にコールバックを渡すと、要素ができたときに呼ばれる。React 19
            からは、コールバックが返した関数が、要素が消えるときに後片付けとして呼ばれる。下の
            textarea では、大きさの監視をその後片付けで止めている。
          </p>
        </>
      }
    >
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
    </TopicSection>
  );
}
