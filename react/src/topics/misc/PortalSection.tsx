import { X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./PortalSection.tsx?raw";

function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div role="dialog" aria-modal className="w-80 rounded-lg bg-white p-4 shadow-lg">
        <div className="flex justify-end">
          <button type="button" aria-label="閉じる" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ModalOpener({ usesPortal }: { usesPortal: boolean }) {
  const [open, setOpen] = useState(false);
  const modal = open && (
    <Modal onClose={() => setOpen(false)}>
      <p className="text-sm">{usesPortal ? "body の直下に描画した" : "親の中に描画した"}</p>
      <Button className="mt-3">モーダルの中のボタン</Button>
    </Modal>
  );

  return (
    <div className="h-28 overflow-hidden rounded border border-gray-200 bg-white p-3 [transform:translateZ(0)]">
      <p className="text-xs text-gray-500">overflow: hidden と transform を持つ親</p>
      <Button className="mt-2" onClick={() => setOpen(true)}>
        {usesPortal ? "Portal で開く" : "Portal なしで開く"}
      </Button>
      {usesPortal ? modal && createPortal(modal, document.body) : modal}
    </div>
  );
}

export function PortalSection() {
  const [portalClicks, setPortalClicks] = useState(0);
  const [inlineClicks, setInlineClicks] = useState(0);

  return (
    <TopicSection
      source={{ fileName: "PortalSection.tsx", code: sourceCode }}
      title="Portal：DOM 上の別の場所に描画する"
      description={
        <>
          <p>
            どちらのモーダルも <code>position: fixed</code>{" "}
            で画面全体を覆うつもりで書いている。Portal なしで開くと、親の transform と overflow
            の影響を受け、親の枠の中に閉じ込められてしまう。<code>createPortal</code> で{" "}
            <code>document.body</code> の直下に描画すると、親の影響を受けずに画面全体を覆える。
          </p>
          <p>
            Portal の中身は、DOM 上は body の直下にあるが、React
            の中では元の場所の子のまま。そのため、モーダルの中のクリックは、React
            のツリーをさかのぼって親の onClick まで届く。モーダルの中のボタンを押すと、Portal
            ありでも下の回数が増える。
          </p>
        </>
      }
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: Portal の中からイベントが届くことを見せるためだけに、div で受け取る */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: 同上 */}
      <div
        onClick={(event) => {
          const dialog = (event.target as Element).closest("[role=dialog]");
          if (!dialog) {
            return;
          }
          // DOM 上は body の直下にあっても、React のツリーではこの div の子なのでここに届く
          if (dialog.parentElement?.parentElement === document.body) {
            setPortalClicks((prev) => prev + 1);
          } else {
            setInlineClicks((prev) => prev + 1);
          }
        }}
      >
        <div className="grid gap-3 md:grid-cols-2">
          <ModalOpener usesPortal={false} />
          <ModalOpener usesPortal />
        </div>
        <p className="mt-2 text-sm text-gray-600">
          親の div に届いた、モーダルの中でのクリック: Portal なし {inlineClicks} 回 / Portal あり{" "}
          {portalClicks} 回
        </p>
      </div>
    </TopicSection>
  );
}
