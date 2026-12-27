import { TopicSection } from "../../components/TopicSection";
import { BearStore } from "./BearStore";
import sourceCode from "./BearStore.tsx?raw";

export function ZustandSection() {
  return (
    <TopicSection
      source={{ fileName: "BearStore.tsx", code: sourceCode }}
      title="Zustand：セレクタで必要な値だけを購読する"
      description={
        <>
          <p>
            ストアは <code>create</code> で作り、コンポーネントは{" "}
            <code>useBearStore(selector)</code> で値を読む。Provider は要らない。
          </p>
          <p>
            クマを追加すると、クマを読んでいるコンポーネントだけが再描画され、魚を読んでいるコンポーネントは再描画されない。セレクタの戻り値が前回と同じなら再描画しないため。セレクタを渡さずにストア全体を読むと、何が変わっても再描画される。
          </p>
        </>
      }
    >
      <BearStore />
    </TopicSection>
  );
}
