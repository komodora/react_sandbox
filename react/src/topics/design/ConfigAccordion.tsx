import { useState } from "react";

type Item = { title: string; body: string };

export function ConfigAccordion({ items }: { items: Item[] }) {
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
