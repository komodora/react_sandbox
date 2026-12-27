import { wait } from "./wait";

/** 本物のデータベースの代わり。どの関数も、取得に時間がかかるふりをする */

export type Product = { id: number; name: string; category: "react" | "next" };

const products: Product[] = [
  { id: 1, name: "React 入門", category: "react" },
  { id: 2, name: "Hooks 実践", category: "react" },
  { id: 3, name: "App Router 入門", category: "next" },
  { id: 4, name: "キャッシュ徹底解説", category: "next" },
];

export async function searchProducts(query: string) {
  await wait(800);
  return products.filter((product) => product.name.includes(query) || product.category === query);
}

export async function getPost() {
  await wait(300);
  return {
    title: "Next.js 16 を試した",
    body: "Cache Components を有効にして、ネタを書いてみた。",
  };
}

export async function getComments() {
  await wait(1500);
  return ["読みました", "参考になった", "キャッシュの節が分かりやすい"];
}

export async function getUser(id: string) {
  await wait(1000);
  return { id, name: "山田 太郎" };
}

export async function getUserPosts(id: string) {
  await wait(1000);
  return [`${id} の投稿 1`, `${id} の投稿 2`];
}

export async function getDelayedText(label: string, ms: number) {
  await wait(ms);
  return `${label}（${ms}ms）`;
}
