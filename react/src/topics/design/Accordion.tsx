import { ChevronDown } from "lucide-react";
import { createContext, type ReactNode, use, useId, useState } from "react";

const AccordionContext = createContext<{
  openId: string | null;
  toggle: (id: string) => void;
} | null>(null);
const ItemContext = createContext<string | null>(null);

function useAccordion() {
  const accordion = use(AccordionContext);
  const itemId = use(ItemContext);
  if (!accordion || !itemId) {
    throw new Error("Accordion.Item の中で使う");
  }
  return { isOpen: accordion.openId === itemId, toggle: () => accordion.toggle(itemId), itemId };
}

function AccordionRoot({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));
  return (
    <AccordionContext value={{ openId, toggle }}>
      <div className="divide-y divide-gray-200 rounded border border-gray-200 bg-white">
        {children}
      </div>
    </AccordionContext>
  );
}

function AccordionItem({ children }: { children: ReactNode }) {
  const id = useId();
  return <ItemContext value={id}>{children}</ItemContext>;
}

function AccordionTrigger({ children }: { children: ReactNode }) {
  const { isOpen, toggle, itemId } = useAccordion();
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={`${itemId}-panel`}
      className="flex w-full justify-between px-3 py-2 text-left font-bold"
      onClick={toggle}
    >
      {children}
      <ChevronDown size={18} className={isOpen ? "rotate-180" : ""} aria-hidden />
    </button>
  );
}

function AccordionPanel({ children }: { children: ReactNode }) {
  const { isOpen, itemId } = useAccordion();
  if (!isOpen) {
    return null;
  }
  return (
    <div id={`${itemId}-panel`} className="px-3 pb-2 text-sm">
      {children}
    </div>
  );
}

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});
