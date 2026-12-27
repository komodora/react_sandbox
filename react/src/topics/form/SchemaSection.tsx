import { TopicSection } from "../../components/TopicSection";
import { SignupForm } from "./SignupForm";
import sourceCode from "./SignupForm.tsx?raw";

export function SchemaSection() {
  return (
    <TopicSection
      source={{ fileName: "SignupForm.tsx", code: sourceCode }}
      title="React Hook Form と Zod：スキーマで検証する"
      description={
        <>
          <p>
            検証の規則を Zod のスキーマ <code>signupSchema</code> にまとめ、<code>zodResolver</code>{" "}
            で React Hook Form
            に渡している。フォームの型もスキーマから作るので、規則と型がずれない。
          </p>
          <p>
            何も入力せずに送信すると、各欄にエラーが出る。一度送信した後は、入力するたびに検証し直されてエラーが消えていく。
          </p>
          <p>
            「パスワード（確認）」のように複数の欄にまたがる規則は <code>refine</code>{" "}
            で書き、エラーを出す欄を <code>path</code> で指定する。refine
            は他の欄の検証がすべて通ってから実行されるので、確認欄のエラーは、ほかの欄を正しく埋めてから出る。
          </p>
        </>
      }
    >
      <SignupForm />
    </TopicSection>
  );
}
