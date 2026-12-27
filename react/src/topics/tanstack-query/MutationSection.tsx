import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { TopicSection } from "../../components/TopicSection";
import { createTodo, fetchTodos } from "./fakeServer";
import sourceCode from "./MutationSection.tsx?raw";
import { RequestLog } from "./RequestLog";

export function MutationSection() {
  const queryClient = useQueryClient();
  const { data: todos } = useQuery({ queryKey: ["todos"], queryFn: fetchTodos });
  const mutation = useMutation({
    mutationFn: createTodo,
    // 成功しても失敗しても、サーバーの最新の一覧を取得し直す
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  return (
    <TopicSection
      source={{ fileName: "MutationSection.tsx", code: sourceCode }}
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
      <form
        className="flex items-center gap-2"
        action={(formData) => {
          mutation.mutate(String(formData.get("title") ?? ""));
        }}
      >
        <input
          name="title"
          className="rounded border border-gray-300 px-2 py-1"
          placeholder="タスク"
          required
        />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
        >
          追加
        </button>
      </form>
      {mutation.isError && <p className="mt-2 text-sm text-red-600">{mutation.error.message}</p>}
      <ul className="mt-3 list-disc space-y-1 pl-6 text-sm">
        {todos?.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
        {mutation.isPending && <li className="text-gray-400">{mutation.variables}（保存中…）</li>}
      </ul>
      <RequestLog />
    </TopicSection>
  );
}
