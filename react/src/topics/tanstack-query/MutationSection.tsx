import { TopicSection } from "../../components/TopicSection";
import { RequestLog } from "./RequestLog";
import { TodoForm } from "./TodoForm";
import sourceCode from "./TodoForm.tsx?raw";

export function MutationSection() {
  return (
    <TopicSection
      source={{ fileName: "TodoForm.tsx", code: sourceCode }}
      title="useMutation と invalidateQueries：更新したら取得し直す"
      description={
        <>
          <p>
            タスクの追加は <code>useMutation</code> で送る。終わったら{" "}
            <code>invalidateQueries</code> で <code>["todos"]</code>{" "}
            のキャッシュを古い扱いにし、一覧を取得し直す。どの画面がその一覧を使っているかを知らなくても、キーだけで最新にできる。
          </p>
          <p>
            送信中は、送った内容（<code>mutation.variables</code>
            ）を薄く一覧に足して、結果を待たずに見せている。キャッシュを書き換えないので、失敗しても元に戻す処理は要らない。タイトルに「失敗」を含めると確かめられる。
          </p>
        </>
      }
    >
      <TodoForm />
      <RequestLog />
    </TopicSection>
  );
}
