import type { ComponentType } from "react";

export type Topic = {
  /** URL の /topics/<slug> に使う */
  slug: string;
  title: string;
  /** 一覧とネタのページの冒頭に出す、ネタの要約 */
  summary: string;
  Component: ComponentType;
};
