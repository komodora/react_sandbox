import { ChevronDown, RotateCcw } from "lucide-react";
import { createContext, type ReactNode, use, useId, useState } from "react";

import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./CompoundSection.tsx?raw";

// --- props で中身を渡す版 ---

type Item = { title: string; body: string };

function ConfigAccordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="divide-y divide-gray-200 rounded border border-gray-200 bg-white">
      {items.map((item, index) => (
        <div key={item.title}>
          <button
            type="button"
            className="w-full px-3 py-2 text-left font-bold"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {item.title}
          </button>
          {openIndex === index && <p className="px-3 pb-2 text-sm">{item.body}</p>}
        </div>
      ))}
    </div>
  );
}

// --- Compound Components 版 ---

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

const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});

export function CompoundSection() {
  return (
    <TopicSection
      source={{ fileName: "CompoundSection.tsx", code: sourceCode }}
      title="Compound Components：部品を組み合わせて使わせる"
      description={
        <>
          <p>
            左は、見出しと本文を <code>items</code>{" "}
            で渡す作り。使う側は楽だが、「この項目だけアイコンを付けたい」「本文に表を入れたい」となるたびに
            props が増えていく。
          </p>
          <p>
            右は、<code>Accordion</code> / <code>Accordion.Item</code> /{" "}
            <code>Accordion.Trigger</code> / <code>Accordion.Panel</code>{" "}
            を組み合わせて使う作り。どれが開いているかは Context
            で共有するので、使う側は開閉の仕組みを知らずに、中身を自由な JSX で書ける。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ConfigAccordion
          items={[
            { title: "配送について", body: "3 営業日以内に発送する。" },
            { title: "返品について", body: "到着から 7 日以内なら返品できる。" },
          ]}
        />
        <Accordion>
          <Accordion.Item>
            <Accordion.Trigger>配送について</Accordion.Trigger>
            <Accordion.Panel>3 営業日以内に発送する。</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Trigger>
              <span className="flex items-center gap-1">
                <RotateCcw size={16} aria-hidden />
                返品について
              </span>
            </Accordion.Trigger>
            <Accordion.Panel>
              <table className="w-full text-left">
                <tbody>
                  <tr>
                    <th>期限</th>
                    <td>到着から 7 日以内</td>
                  </tr>
                  <tr>
                    <th>送料</th>
                    <td>お客様負担</td>
                  </tr>
                </tbody>
              </table>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </div>
    </TopicSection>
  );
}
