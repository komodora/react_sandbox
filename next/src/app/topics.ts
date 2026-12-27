import type { Route } from "next";

export type Topic = {
  href: Route;
  title: string;
  summary: string;
};

/** サイドバーとトップページに並べるネタ。src/app/topics/<ネタ名>/page.tsx を追加したらここにも足す */
export const topics = {
  routing: {
    href: "/topics/routing",
    title: "ルーティング",
    summary:
      "フォルダの置き方で URL と画面の組み立てが決まる。layout と template、動的ルート、Route Groups、モーダルの作り方を確かめる。",
  },
} satisfies Record<string, Topic>;

export const topicList: Topic[] = Object.values(topics);
