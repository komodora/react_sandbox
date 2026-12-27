export type Article = { id: string; title: string; titleEn: string; description: string };

export const articles: Article[] = [
  {
    id: "1",
    title: "猫の飼い方",
    titleEn: "Living with Cats",
    description: "猫と暮らすための基本",
  },
  {
    id: "2",
    title: "犬の散歩",
    titleEn: "Walking Your Dog",
    description: "毎日の散歩を楽しくするこつ",
  },
  {
    id: "3",
    title: "金魚の世話",
    titleEn: "Caring for Goldfish",
    description: "水槽の掃除と餌の量",
  },
];

export function findArticle(id: string) {
  return articles.find((article) => article.id === id);
}
