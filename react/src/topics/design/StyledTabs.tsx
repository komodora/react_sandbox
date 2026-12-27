import { useTabs } from "./useTabs";

const tabs = ["概要", "仕様", "レビュー"] as const;
const contents: Record<(typeof tabs)[number], string> = {
  概要: "軽くて丈夫な水筒。",
  仕様: "容量 500ml、重さ 200g。",
  レビュー: "★★★★☆ 保温がよく効く。",
};

export function UnderlineTabs() {
  const { selected, getTabListProps, getTabProps, getPanelProps } = useTabs(tabs);
  return (
    <div className="rounded border border-gray-200 bg-white p-3">
      <div {...getTabListProps()} className="flex gap-4 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            {...getTabProps(tab)}
            className={`-mb-px border-b-2 pb-1 ${selected === tab ? "border-blue-600 font-bold" : "border-transparent"}`}
          >
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <p key={tab} {...getPanelProps(tab)} className="pt-2 text-sm">
          {contents[tab]}
        </p>
      ))}
    </div>
  );
}

export function PillTabs() {
  const { selected, getTabListProps, getTabProps, getPanelProps } = useTabs(tabs);
  return (
    <div className="rounded border border-gray-200 bg-white p-3">
      <div {...getTabListProps()} className="inline-flex rounded-full bg-gray-100 p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            {...getTabProps(tab)}
            className={`rounded-full px-3 py-0.5 text-sm ${selected === tab ? "bg-white shadow" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <p key={tab} {...getPanelProps(tab)} className="pt-2 text-sm">
          {contents[tab]}
        </p>
      ))}
    </div>
  );
}
