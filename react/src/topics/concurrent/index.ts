import type { Topic } from "../Topic";
import { ConcurrentTopic } from "./ConcurrentTopic";

export const concurrentTopic: Topic = {
  slug: "concurrent",
  title: "並行レンダリング",
  summary:
    "useTransition、useDeferredValue、Suspense を使い、重い描画や読み込みがあっても操作を止めずに済む仕組みを確かめる。",
  Component: ConcurrentTopic,
};
