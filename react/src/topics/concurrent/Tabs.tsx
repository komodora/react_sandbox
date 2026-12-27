import { useState, useTransition } from "react";

import { SlowList } from "./SlowList";

type Tab = "about" | "posts" | "contact";

const tabLabels: Record<Tab, string> = { about: "紹介", posts: "投稿（重い）", contact: "連絡先" };

function TabContent({ tab }: { tab: Tab }) {
  if (tab === "posts") {
    return <SlowList label="投稿" />;
  }
  return <p className="h-24 text-sm">{tabLabels[tab]}のページ</p>;
}

export function Tabs({ usesTransition }: { usesTransition: boolean }) {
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
