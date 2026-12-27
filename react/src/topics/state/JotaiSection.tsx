import { TopicSection } from "../../components/TopicSection";
import { PriceCalculator } from "./PriceCalculator";
import sourceCode from "./PriceCalculator.tsx?raw";

export function JotaiSection() {
  return (
    <TopicSection
      source={{ fileName: "PriceCalculator.tsx", code: sourceCode }}
      title="Jotai：小さな atom を組み合わせる"
      description={
        <>
          <p>
            状態を 1 つの大きなストアではなく、単価と個数という小さな atom に分けて持つ。合計は 2
            つの atom から計算する atom で、元の値が変わると自動で計算し直される。
          </p>
          <p>
            単価を変えると、単価と合計だけが再描画され、個数は再描画されない。コンポーネントは読んだ
            atom が変わったときだけ再描画される。<code>useSetAtom</code>{" "}
            は書き込むための関数だけを返すので、値が変わっても再描画されない。
          </p>
          <p>
            Zustand は「1 つのストアから必要な部分を選ぶ」、Jotai は「小さな atom
            を組み合わせる」という考え方の違いがある。
          </p>
        </>
      }
    >
      <PriceCalculator />
    </TopicSection>
  );
}
