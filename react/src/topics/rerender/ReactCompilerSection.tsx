import { TopicSection } from "../../components/TopicSection";
import { ParentWithCompiler, ParentWithoutCompiler } from "./CompilerParents";
import sourceCode from "./CompilerParents.tsx?raw";

export function ReactCompilerSection() {
  return (
    <TopicSection
      source={{ fileName: "CompilerParents.tsx", code: sourceCode }}
      title="React Compiler：memo を書かずに自動で最適化する"
      description={
        <>
          <p>
            2 つの親はまったく同じコードで、違いは右の親の先頭にある <code>"use memo"</code>{" "}
            だけ。このアプリは、この指示を書いたコンポーネントだけを React Compiler
            が変換するように設定している。
          </p>
          <p>
            親の count を増やすと、左の子は毎回再描画され、右の子は再描画されない。Compiler
            は、関数や JSX を依存する値が変わったときだけ作り直すコードに変換する。そのため、memo や
            useCallback を手で書いたのと同じ効果になる。React DevTools
            では、変換されたコンポーネントに「Memo ✨」の印がつく。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ParentWithoutCompiler />
        <ParentWithCompiler />
      </div>
    </TopicSection>
  );
}
