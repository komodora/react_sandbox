import { wait } from "./wait";

/**
 * サーバーのメモリに置く、本物のデータベースの代わり。サーバーを再起動すると消える。
 * 読み書きのたびに少し待ち、本物のデータベースのふりをする
 */
export function createListStore(initial: string[]) {
  let items = [...initial];
  return {
    async list() {
      await wait(300);
      return items;
    },
    async add(item: string) {
      await wait(300);
      // 画面に収まるよう、新しい 5 件だけを残す
      items = [...items, item].slice(-5);
    },
  };
}

export const notesStore = createListStore(["最初のメモ"]);
export const todosStore = createListStore(["牛乳を買う"]);
export const logStore = createListStore([]);
