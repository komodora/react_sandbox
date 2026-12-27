import preview from "../../../.storybook/preview";
import { TopicSection } from "./TopicSection";

const meta = preview.meta({
  component: TopicSection,
});

export const Default = meta.story({
  args: {
    title: "useState",
    description: <p>ボタンを押すと、表示している数が 1 ずつ増える。</p>,
    children: (
      <button type="button" className="rounded bg-blue-600 px-3 py-1 text-white">
        +1
      </button>
    ),
  },
});

export const WithSource = meta.story({
  args: {
    ...Default.input.args,
    source: {
      fileName: "Counter.tsx",
      code: `export function Counter() {
  return <button type="button">+1</button>;
}
`,
    },
  },
});
