import { type KeyboardEvent, useId, useRef, useState } from "react";

/** タブの見た目を持たず、状態、キーボード操作、アクセシビリティ用の属性だけを提供する */
export function useTabs<T extends string>(tabs: readonly T[]) {
  const [selected, setSelected] = useState<T>(tabs[0]);
  const baseId = useId();
  const tabRefs = useRef(new Map<T, HTMLButtonElement>());

  const moveFocus = (from: T, step: number) => {
    const index = (tabs.indexOf(from) + step + tabs.length) % tabs.length;
    const next = tabs[index];
    setSelected(next);
    tabRefs.current.get(next)?.focus();
  };

  return {
    selected,
    getTabListProps: () => ({ role: "tablist" }),
    getTabProps: (tab: T) => ({
      ref: (element: HTMLButtonElement | null) => {
        if (element) {
          tabRefs.current.set(tab, element);
        } else {
          tabRefs.current.delete(tab);
        }
      },
      role: "tab",
      type: "button" as const,
      id: `${baseId}-tab-${tab}`,
      "aria-selected": selected === tab,
      "aria-controls": `${baseId}-panel-${tab}`,
      // 選ばれているタブだけを Tab キーで止まる場所にし、タブ間は矢印キーで移動させる
      tabIndex: selected === tab ? 0 : -1,
      onClick: () => setSelected(tab),
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "ArrowRight") {
          moveFocus(tab, 1);
        } else if (event.key === "ArrowLeft") {
          moveFocus(tab, -1);
        }
      },
    }),
    getPanelProps: (tab: T) => ({
      role: "tabpanel",
      id: `${baseId}-panel-${tab}`,
      "aria-labelledby": `${baseId}-tab-${tab}`,
      hidden: selected !== tab,
    }),
  };
}
