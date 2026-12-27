import { X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "../../components/Button";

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

export function ModalOpener({ usesPortal }: { usesPortal: boolean }) {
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
