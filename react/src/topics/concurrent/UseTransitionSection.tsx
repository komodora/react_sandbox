import { useState, useTransition } from "react";

import { TopicSection } from "../../components/TopicSection";
import { SlowList } from "./SlowList";
import sourceCode from "./UseTransitionSection.tsx?raw";

type Tab = "about" | "posts" | "contact";

const tabLabels: Record<Tab, string> = { about: "紹介", posts: "投稿（重い）", contact: "連絡先" };

function TabContent({ tab }: { tab: Tab }) {
  if (tab === "posts") {
    return <SlowList label="投稿" />;
  }
  return <p className="h-24 text-sm">{tabLabels[tab]}のページ</p>;
}

function Tabs({ usesTransition }: { usesTransition: boolean }) {
  const [tab, setTab] = useState<Tab>("about");
  const [isPending, startTransition] = useTransition();

  const selectTab = (next: Tab) => {
    if (usesTransition) {
      startTransition(() => setTab(next));
    } else {
      setTab(next);
    }
  };

  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">{usesTransition ? "useTransition あり" : "useTransition なし"}</p>
      <div className="flex gap-1">
        {(Object.keys(tabLabels) as Tab[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => selectTab(key)}
            className={`rounded px-2 py-1 text-sm ${tab === key ? "bg-blue-600 text-white" : "bg-gray-100"}`}
          >
            {tabLabels[key]}
          </button>
        ))}
      </div>
      <div className={isPending ? "opacity-50" : ""}>
        <TabContent tab={tab} />
      </div>
    </div>
  );
}

export function UseTransitionSection() {
  return (
    <TopicSection
      source={{ fileName: "UseTransitionSection.tsx", code: sourceCode }}
      title="useTransition：急がない更新を後回しにする"
      description={
        <>
          <p>
            「投稿」タブは描画に約 250ms
            かかる。「投稿」を押してすぐ「連絡先」を押すと、useTransition
            なしでは投稿の描画が終わるまで画面が固まり、クリックが遅れて反映される。
          </p>
          <p>
            useTransition ありでは、タブの切り替えを <code>startTransition</code>{" "}
            で包んでいる。React
            は描画の途中でも新しい操作を優先し、要らなくなった「投稿」の描画を捨てて「連絡先」に切り替える。描画中は{" "}
            <code>isPending</code> が true になるので、古い内容を薄く表示している。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <Tabs usesTransition={false} />
        <Tabs usesTransition />
      </div>
    </TopicSection>
  );
}
