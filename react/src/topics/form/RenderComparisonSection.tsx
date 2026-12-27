import { TopicSection } from "../../components/TopicSection";
import { StateVsHookForm } from "./StateVsHookForm";
import sourceCode from "./StateVsHookForm.tsx?raw";

export function RenderComparisonSection() {
  return (
    <TopicSection
      source={{ fileName: "StateVsHookForm.tsx", code: sourceCode }}
      title="入力のたびに再描画されるか"
      description={
        <>
          <p>
            どちらの欄にも文字を打ってみる。useState で管理するフォームは、1 文字ごとに state
            が変わり、フォーム全体が再描画される。
          </p>
          <p>
            React Hook Form は、<code>register</code> で入力欄を非制御のまま登録し、値は DOM
            から読む。そのため打っても再描画されない。欄の多いフォームほど差が大きくなる。
          </p>
        </>
      }
    >
      <StateVsHookForm />
    </TopicSection>
  );
}
