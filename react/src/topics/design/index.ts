import type { Topic } from "../Topic";
import { DesignTopic } from "./DesignTopic";

export const designTopic: Topic = {
  slug: "design",
  title: "コンポーネント設計",
  summary:
    "Compound Components、headless UI、制御と非制御という、再利用しやすいコンポーネントを作るためのパターンを確かめる。",
  Component: DesignTopic,
};
