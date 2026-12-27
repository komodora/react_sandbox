import { TopicSection } from "../../components/TopicSection";
import { ExternalStore } from "./ExternalStore";
import sourceCode from "./ExternalStore.tsx?raw";

export function UseSyncExternalStoreSection() {
  return (
    <TopicSection
      source={{ fileName: "ExternalStore.tsx", code: sourceCode }}
      title="useSyncExternalStore：React の外にある状態を読む"
      description={
        <>
          <p>
            <code>counterStore</code> は React とは無関係な、普通の JavaScript
            のオブジェクト。useSyncExternalStore
            に「購読する関数」と「今の値を返す関数」を渡すと、ストアが変わったときに再描画される。離れた
            2 つのコンポーネントが、props も Context も使わずに同じ値を共有している。
          </p>
          <p>
            ウィンドウの幅のように、ブラウザが持っている値も同じ方法で読める。次の節の Zustand
            も、内部ではこの仕組みで React とつながっている。
          </p>
        </>
      }
    >
      <ExternalStore />
    </TopicSection>
  );
}
