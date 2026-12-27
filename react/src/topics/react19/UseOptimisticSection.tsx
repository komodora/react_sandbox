import { TopicSection } from "../../components/TopicSection";
import { TodoList } from "./TodoList";
import sourceCode from "./TodoList.tsx?raw";

export function UseOptimisticSection() {
  return (
    <TopicSection
      source={{ fileName: "TodoList.tsx", code: sourceCode }}
      title="useOptimistic：結果を待たずに画面へ反映する"
      description={
        <>
          <p>
            追加したタスクは、保存の完了（1
            秒）を待たずにすぐ一覧に出る。保存中は薄く表示し、完了すると通常の表示になる。
          </p>
          <p>
            <code>useOptimistic</code>{" "}
            が返す値は、Action（transition）の実行中だけ仮の値になり、終わると元の state
            に戻る。保存に成功したら本物の state
            を更新しておくので、そのまま残る。失敗したら更新しないので、仮のタスクは自然に消える。タイトルに「失敗」を含めると確かめられる。
          </p>
        </>
      }
    >
      <TodoList />
    </TopicSection>
  );
}
