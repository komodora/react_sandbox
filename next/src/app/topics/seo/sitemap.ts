import type { MetadataRoute } from "next";

import { articles } from "./articles/articles";

// 検索エンジンに、記事の URL を一覧で知らせる。/topics/seo/sitemap.xml として配られる
export default function sitemap(): MetadataRoute.Sitemap {
  return articles.map((article) => ({
    url: `http://localhost:3000/topics/seo/articles/${article.id}`,
    changeFrequency: "monthly",
  }));
}
