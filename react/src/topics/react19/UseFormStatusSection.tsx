import { useFormStatus } from "react-dom";

import { TopicSection } from "../../components/TopicSection";
import { wait } from "./fakeApi";
import sourceCode from "./UseFormStatusSection.tsx?raw";

function SubmitButton({ children }: { children: string }) {
  const { pending, data } = useFormStatus();
  const sending = data?.get("message");
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
    >
      {pending ? `「${String(sending)}」を送信中…` : children}
    </button>
  );
}

async function sendMessage(_formData: FormData) {
  await wait(1500);
}

export function UseFormStatusSection() {
  return (
    <TopicSection
      source={{ fileName: "UseFormStatusSection.tsx", code: sourceCode }}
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
      <form action={sendMessage} className="flex items-center gap-2">
        <input
          name="message"
          className="rounded border border-gray-300 px-2 py-1"
          placeholder="メッセージ"
          required
        />
        <SubmitButton>送信</SubmitButton>
      </form>
    </TopicSection>
  );
}
