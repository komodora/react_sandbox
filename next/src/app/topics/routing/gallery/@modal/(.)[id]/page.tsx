import { Suspense } from "react";

import { Modal } from "../../Modal";
import { PhotoView } from "../../PhotoView";

/**
 * (.)[id] は、同じ階層の [id] への移動を横取りする。@modal はスロットでセグメントではないので、(.) で数える。
 * ギャラリーから Link で移動したときだけ、写真のページの代わりにこれがモーダルとして出る。
 * URL を直接開いたときは横取りされないので、ビルド時に作っておく generateStaticParams は置かない
 */
export default function Page({ params }: PageProps<"/topics/routing/gallery/[id]">) {
  return (
    <Modal>
      <Suspense fallback={<div className="h-48 rounded bg-gray-200" />}>
        <PhotoView params={params} size="modal" />
      </Suspense>
    </Modal>
  );
}
