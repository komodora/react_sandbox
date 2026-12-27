import { cacheLife, cacheTag } from "next/cache";

import { todosStore } from "@/lib/memoryStore";

import { addTodoWithRevalidateTag, addTodoWithUpdateTag } from "./todoActions";

/** キャッシュした一覧。"todos" というタグを付け、タグを指定してまとめて捨てられるようにする */
export async function TodoList() {
  "use cache";
  cacheLife("hours");
  cacheTag("todos");
  const todos = await todosStore.list();
  const builtAt = new Date().toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo" });
  return (
    <div className="text-sm">
      <ul className="list-disc pl-6">
        {todos.map((todo, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: 末尾に足すだけで並べ替えないため
          <li key={index}>{todo}</li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-gray-500">この一覧を作った時刻: {builtAt}</p>
    </div>
  );
}

export function TodoForms() {
  return (
    <div className="space-y-2">
      {[
        { action: addTodoWithUpdateTag, label: "追加して updateTag" },
        { action: addTodoWithRevalidateTag, label: "追加して revalidateTag" },
      ].map(({ action, label }) => (
        <form key={label} action={action} className="flex items-center gap-2">
          <input
            name="todo"
            required
            className="rounded border border-gray-300 px-2 py-1 text-sm"
            placeholder="タスク"
          />
          <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
            {label}
          </button>
        </form>
      ))}
    </div>
  );
}
