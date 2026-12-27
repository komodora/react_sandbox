import { startTransition, useOptimistic, useState } from "react";

import { TopicSection } from "../../components/TopicSection";
import { saveName } from "./fakeApi";
import sourceCode from "./UseOptimisticSection.tsx?raw";

type Todo = { id: number; title: string; sending: boolean };

export function UseOptimisticSection() {
  const [todos, setTodos] = useState<Todo[]>([{ id: 1, title: "牛乳を買う", sending: false }]);
  const [error, setError] = useState<string | null>(null);
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(todos, (current, title: string) => [
    ...current,
    { id: -Date.now(), title, sending: true },
  ]);

  // form の action に渡した関数は、React が transition の中で実行する
  const addTodo = async (formData: FormData) => {
    const title = String(formData.get("title") ?? "");
    setError(null);
    addOptimisticTodo(title);
    try {
      // 疑似 API では、名前の保存をタスクの保存に見立てている
      const saved = await saveName(title);
      // await の後の更新は transition の外に出てしまうので、もう一度 transition で包む
      startTransition(() => {
        setTodos((prev) => [...prev, { id: Date.now(), title: saved, sending: false }]);
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <TopicSection
      source={{ fileName: "UseOptimisticSection.tsx", code: sourceCode }}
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
      <form action={addTodo} className="flex items-center gap-2">
        <input
          name="title"
          className="rounded border border-gray-300 px-2 py-1"
          placeholder="タスク"
          required
        />
        <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
          追加
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <ul className="mt-3 list-disc space-y-1 pl-6">
        {optimisticTodos.map((todo) => (
          <li key={todo.id} className={todo.sending ? "text-gray-400" : ""}>
            {todo.title}
            {todo.sending && "（保存中…）"}
          </li>
        ))}
      </ul>
    </TopicSection>
  );
}
