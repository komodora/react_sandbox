import { TopicSection } from "../../components/TopicSection";
import { NameForm } from "./NameForm";
import sourceCode from "./NameForm.tsx?raw";

export function UseActionStateSection() {
  return (
    <TopicSection
      source={{ fileName: "NameForm.tsx", code: sourceCode }}
      title="Actions と useActionState：送信中と結果の state をまとめて扱う"
      description={
        <>
          <p>
            <code>{"<form action={formAction}>"}</code>{" "}
            に非同期関数を渡すと、送信時にその関数が呼ばれる。useActionState は、関数の戻り値を次の
            state にし、実行中かどうかを <code>isPending</code> で教えてくれる。
          </p>
          <p>
            自分で <code>useState</code> を 3 つ（結果、エラー、送信中）用意して{" "}
            <code>onSubmit</code> で切り替える書き方と比べて、送信の流れを 1
            つの関数にまとめられる。名前に「失敗」を含めると、エラーの表示を確かめられる。
          </p>
          <p>
            送信が終わると入力欄が空に戻る。form の action に関数を渡すと、送信後に React
            がフォームをリセットするため。
          </p>
        </>
      }
    >
      <NameForm />
    </TopicSection>
  );
}
