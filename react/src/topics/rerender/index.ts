import type { Topic } from "../Topic";
import { RerenderTopic } from "./RerenderTopic";

export const rerenderTopic: Topic = {
  slug: "rerender",
  title: "再描画",
  summary:
    "再描画が起きる条件と、memo、useCallback、useMemo、React Compiler で再描画や重い計算を減らす方法を、描画回数を数えながら確かめる。",
  Component: RerenderTopic,
};
