import { TopicSection } from "../../components/TopicSection";
import { Tabs } from "./Tabs";
import sourceCode from "./Tabs.tsx?raw";

export function UseTransitionSection() {
  return (
    <TopicSection
      source={{ fileName: "Tabs.tsx", code: sourceCode }}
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
