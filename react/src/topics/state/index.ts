import type { Topic } from "../Topic";
import { StateTopic } from "./StateTopic";

export const stateTopic: Topic = {
  slug: "state",
  title: "状態管理",
  summary:
    "Context の再描画の問題と、useSyncExternalStore、Zustand、Jotai で必要な部分だけを再描画する方法を、描画回数を比べて確かめる。",
  Component: StateTopic,
};
