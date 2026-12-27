import Link from "next/link";

import { photos } from "./photos";

export default function Page() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {photos.map((photo) => (
        <Link
          key={photo.id}
          href={`/topics/routing/gallery/${photo.id}`}
          className={`flex h-24 items-end rounded p-2 text-sm font-bold ${photo.color}`}
        >
          {photo.title}
        </Link>
      ))}
    </div>
  );
}
