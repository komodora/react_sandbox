import { Suspense } from "react";

import preview from "../../../.storybook/preview";
import { CodeBlock } from "./CodeBlock";

const meta = preview.meta({
  component: CodeBlock,
  decorators: [
    (Story) => (
      <Suspense fallback={<p>色付け中…</p>}>
        <Story />
      </Suspense>
    ),
  ],
});

export const Default = meta.story({
  args: {
    code: `import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>count: {count}</button>;
}
`,
  },
});
