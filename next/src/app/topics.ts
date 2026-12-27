type Topic = {
  href: `/topics/${string}`;
  title: string;
};

/** トップページに並べるネタ。src/app/topics/<ネタ名>/page.tsx を追加したらここにも足す */
export const topics: Topic[] = [];
