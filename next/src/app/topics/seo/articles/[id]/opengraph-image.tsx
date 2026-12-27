import { ImageResponse } from "next/og";

import { findArticle } from "../articles";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// SNS で共有されたときに表示する画像を、記事ごとに JSX から作る
export default async function OpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  const article = findArticle((await params).id);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "linear-gradient(135deg, #1e3a8a, #0f766e)",
        color: "white",
      }}
    >
      <div style={{ fontSize: 40, opacity: 0.8 }}>Next Sandbox</div>
      {/* 既定のフォントには日本語の字形がないので、英語のタイトルを出す */}
      <div style={{ fontSize: 96, fontWeight: 700 }}>{article?.titleEn ?? "Not Found"}</div>
    </div>,
    size,
  );
}
