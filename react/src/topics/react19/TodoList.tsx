import { startTransition, useOptimistic, useState } from "react";

import { saveName } from "./fakeApi";

type Todo = { id: number; title: string; sending: boolean };

export function TodoList() {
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
    <>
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
    </>
  );
}
