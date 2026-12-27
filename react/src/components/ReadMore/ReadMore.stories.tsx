import preview from "../../../.storybook/preview";
import { ReadMore } from "./ReadMore";

const meta = preview.meta({
  component: ReadMore,
  decorators: [
    (Story) => (
      <div className="w-[500px]">
        <Story />
      </div>
    ),
  ],
});

export const Overflowing = meta.story({
  args: {
    children: "この文章はダミー文章です。".repeat(10),
  },
});

export const Short = meta.story({
  args: {
    children: "この文章はダミー文章です。",
  },
});
