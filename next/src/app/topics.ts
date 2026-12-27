import type { Route } from "next";

export type Topic = {
  href: Route;
  title: string;
  summary: string;
};

/** サイドバーとトップページに並べるネタ。src/app/topics/<ネタ名>/page.tsx を追加したらここにも足す */
export const topics = {} satisfies Record<string, Topic>;

export const topicList: Topic[] = Object.values(topics);
