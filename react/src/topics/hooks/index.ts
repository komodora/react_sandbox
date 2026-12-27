import type { Topic } from "../Topic";
import { HooksTopic } from "./HooksTopic";

export const hooksTopic: Topic = {
  slug: "hooks",
  title: "基本の Hooks",
  summary:
    "useState、useReducer、useRef、useEffect と useLayoutEffect、useEffectEvent、カスタムフックの基本的な使い方と、つまずきやすい挙動を確かめる。",
  Component: HooksTopic,
};
