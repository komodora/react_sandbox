import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./HeadlessSection.tsx?raw";
import { useTabs } from "./useTabs";

const tabs = ["概要", "仕様", "レビュー"] as const;
const contents: Record<(typeof tabs)[number], string> = {
  概要: "軽くて丈夫な水筒。",
  仕様: "容量 500ml、重さ 200g。",
  レビュー: "★★★★☆ 保温がよく効く。",
};

function UnderlineTabs() {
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

function PillTabs() {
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

export function HeadlessSection() {
  return (
    <TopicSection
      source={{ fileName: "HeadlessSection.tsx", code: sourceCode }}
      title="headless UI：振る舞いだけを部品にして、見た目は使う側が決める"
      description={
        <>
          <p>
            <code>useTabs</code> は見た目を持たず、選択中のタブ、矢印キーでの移動、role や aria-*
            の属性だけを提供する。使う側は返ってきた <code>getTabProps(tab)</code>{" "}
            などを要素に広げ、見た目は自由に書く。
          </p>
          <p>
            左右はまったく違う見た目だが、同じ useTabs
            を使っているので、どちらもタブにフォーカスして ← → キーで移動できる。Radix UI、React
            Aria、Headless UI などのライブラリは、この考え方で作られている。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <UnderlineTabs />
        <PillTabs />
      </div>
    </TopicSection>
  );
}
