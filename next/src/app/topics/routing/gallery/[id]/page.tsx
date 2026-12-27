import { Suspense } from "react";

import { PhotoView } from "../PhotoView";
import { photos } from "../photos";

export function generateStaticParams() {
  return photos.map((photo) => ({ id: photo.id }));
}

/** URL を直接開いたり再読み込みしたりしたときは、横取りされずにこのページが全体に出る */
export default function Page({ params }: PageProps<"/topics/routing/gallery/[id]">) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-600">写真のページ（モーダルではない）</p>
      <Suspense fallback={<div className="h-64 rounded bg-gray-200" />}>
        <PhotoView params={params} size="page" />
      </Suspense>
    </div>
  );
}
