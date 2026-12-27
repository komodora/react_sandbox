import { TopicSection } from "../../components/TopicSection";
import { MemoChildren } from "./MemoChildren";
import sourceCode from "./MemoChildren.tsx?raw";

export function MemoSection() {
  return (
    <TopicSection
      source={{ fileName: "MemoChildren.tsx", code: sourceCode }}
      title="memo と useCallback：props が同じなら再描画を飛ばす"
      description={
        <>
          <p>
            <code>memo</code> で包んだコンポーネントは、props が前回と同じ（
            <code>Object.is</code> で等しい）なら再描画を飛ばす。親の count
            を増やして、どの子が再描画されるか比べる。
          </p>
          <p>
            memo で包んでも、関数やオブジェクトを描画のたびに作り直して渡すと、毎回「違う
            props」と判定されて効かない。
            <code>useCallback</code>（関数）や <code>useMemo</code>
            （オブジェクト）で同じ参照を保つと、memo が効く。
          </p>
        </>
      }
    >
      <MemoChildren />
    </TopicSection>
  );
}
