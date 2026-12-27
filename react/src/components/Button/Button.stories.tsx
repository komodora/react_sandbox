import preview from "../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  component: Button,
  args: { children: "ボタン" },
});

export const Primary = meta.story({});

export const Secondary = meta.story({
  args: { variant: "secondary" },
});

export const Disabled = meta.story({
  args: { disabled: true },
});
