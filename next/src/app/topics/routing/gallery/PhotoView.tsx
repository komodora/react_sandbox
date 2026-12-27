import { findPhoto } from "./photos";

/** params は URL ごとに違うデータなので、呼ぶ側で Suspense の内側に置き、ページの外枠を URL 間で使い回せるようにする */
export async function PhotoView({
  params,
  size,
}: {
  params: Promise<{ id: string }>;
  size: "page" | "modal";
}) {
  const photo = findPhoto((await params).id);
  if (!photo) {
    return <p className="text-sm text-red-600">その写真はない</p>;
  }
  return (
    <div
      className={`flex items-end rounded p-4 font-bold ${photo.color} ${size === "page" ? "h-64 text-2xl" : "h-48 text-xl"}`}
    >
      {photo.title}
    </div>
  );
}
