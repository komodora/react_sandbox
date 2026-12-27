import { TopicSection } from "../../components/TopicSection";
import { MessageForm } from "./MessageForm";
import sourceCode from "./MessageForm.tsx?raw";

export function UseFormStatusSection() {
  return (
    <TopicSection
      source={{ fileName: "MessageForm.tsx", code: sourceCode }}
      title="useFormStatus：親のフォームが送信中かを子から読む"
      description={
        <>
          <p>
            <code>SubmitButton</code> は props を受け取らずに、自分を囲むフォームが送信中か（
            <code>pending</code>）と、送信中のデータ（<code>data</code>
            ）を読んでいる。送信ボタンを部品にしても、送信中の状態を props で渡さずに済む。
          </p>
          <p>
            useFormStatus は <code>react-dom</code> から import し、<code>{"<form>"}</code>{" "}
            の内側で描画したコンポーネントでだけ使える。form
            と同じコンポーネントの中で呼んでも値は取れない。
          </p>
        </>
      }
    >
      <MessageForm />
    </TopicSection>
  );
}
