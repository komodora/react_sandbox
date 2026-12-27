import { TopicSection } from "../../components/TopicSection";
import { PillTabs, UnderlineTabs } from "./StyledTabs";
import sourceCode from "./useTabs.ts?raw";

export function HeadlessSection() {
  return (
    <TopicSection
      source={{ fileName: "useTabs.ts", code: sourceCode }}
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
