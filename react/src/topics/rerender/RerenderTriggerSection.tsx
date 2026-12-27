import { TopicSection } from "../../components/TopicSection";
import { ParentReceivingChild, ParentRenderingChild } from "./ParentAndChild";
import sourceCode from "./ParentAndChild.tsx?raw";

export function RerenderTriggerSection() {
  return (
    <TopicSection
      source={{ fileName: "ParentAndChild.tsx", code: sourceCode }}
      title="再描画が起きる条件"
      description={
        <>
          <p>
            コンポーネントは、自分の state
            が変わったときと、親が再描画されたときに再描画される。props
            が変わったかどうかは関係ない。左の例では、props
            を受け取らない子も親と一緒に再描画される。
          </p>
          <p>
            右の例では、子を親の中で描くのではなく <code>children</code>{" "}
            として外から渡している。子の要素を作っているのは親の外側なので、親の state
            が変わっても子は再描画されない。memo を使わずに再描画を減らせる手段として覚えておく。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ParentRenderingChild />
        <ParentReceivingChild />
      </div>
    </TopicSection>
  );
}
