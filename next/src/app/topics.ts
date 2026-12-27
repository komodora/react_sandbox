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
  specialFiles: {
    href: "/topics/special-files",
    title: "特別なファイル",
    summary:
      "loading・error・not-found・forbidden など、決まった名前のファイルを置くだけで、読み込み中やエラーのときの画面を差し替えられる。",
  },
  serverClient: {
    href: "/topics/server-client",
    title: "Server と Client",
    summary:
      "コンポーネントがサーバーで動くかブラウザでも動くかの境界と、その境界をまたいで値や部品を渡す方法を確かめる。",
  },
  dataFetching: {
    href: "/topics/data-fetching",
    title: "データ取得",
    summary:
      "Server Component で直接 await し、Suspense ごとに流す。params の扱い、Promise の受け渡し、取得の並べ方とまとめ方を確かめる。",
  },
  caching: {
    href: "/topics/caching",
    title: "キャッシュ",
    summary:
      'Cache Components では、データの取得は既定で毎回行われる。"use cache" と cacheLife で何をどれだけ使い回すかを決め、静的シェルとの関係を確かめる。',
  },
  mutations: {
    href: "/topics/mutations",
    title: "更新と再検証",
    summary:
      "Server Actions でサーバーのデータを書き換え、画面とキャッシュを最新にする。refresh、updateTag、revalidateTag の使い分けを確かめる。",
  },
  serverEntry: {
    href: "/topics/server-entry",
    title: "サーバーの入り口",
    summary:
      "画面以外でサーバーがリクエストを受け取る仕組み。Route Handlers、proxy、cookies と headers、応答後に動く after を試す。",
  },
  rendering: {
    href: "/topics/rendering",
    title: "描画の方式",
    summary:
      "ページをビルド時に作るか、リクエストのたびに作るか。ビルド出力の ○ / ◐ / ƒ、generateStaticParams と ISR、ブラウザだけで描画する部品を確かめる。",
  },
  seo: {
    href: "/topics/seo",
    title: "組み込みの部品と SEO",
    summary:
      "Next.js が用意している画像・フォント・スクリプトの部品と、検索エンジンや SNS 向けのメタデータを試す。",
  },
} satisfies Record<string, Topic>;

export const topicList: Topic[] = Object.values(topics);
