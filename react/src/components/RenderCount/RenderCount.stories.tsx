import { useState } from "react";

import preview from "../../../.storybook/preview";
import { Button } from "../Button";
import { RenderCount } from "./RenderCount";

const meta = preview.meta({
  component: RenderCount,
});

export const Default = meta.story({});

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex items-center gap-3">
      <Button onClick={() => setCount(count + 1)}>count: {count}</Button>
      <RenderCount />
    </div>
  );
}

/** ボタンを押すたびに Counter が描画され、数が 1 ずつ増える */
export const InsideCounter = meta.story({
  render: () => <Counter />,
});
