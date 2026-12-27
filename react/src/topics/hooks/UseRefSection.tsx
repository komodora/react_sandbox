import { TopicSection } from "../../components/TopicSection";
import { RefVsState } from "./RefVsState";
import sourceCode from "./RefVsState.tsx?raw";

export function UseRefSection() {
  return (
    <TopicSection
      source={{ fileName: "RefVsState.tsx", code: sourceCode }}
      title="useRef：描画に使わない値と、DOM への参照"
      description={
        <>
          <p>
            「ref を +1」を押しても画面の数は変わらず、描画回数も増えない。ref
            の値を書き換えても再描画は起きないため。その後「state を +1」を押すと再描画が起き、ref
            に溜まっていた値がまとめて画面に出る。
          </p>
          <p>
            タイマーの ID や前回の値など、覚えておきたいが画面には出さない値は ref に持つ。また、ref
            を要素の <code>ref</code> に渡すと、その DOM を直接操作できる。
          </p>
        </>
      }
    >
      <RefVsState />
    </TopicSection>
  );
}
