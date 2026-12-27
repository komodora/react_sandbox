import { connection } from "next/server";

import { notesStore } from "@/lib/memoryStore";

import { addNoteWithoutRefresh, addNoteWithRefresh } from "./noteActions";

/** リクエストのたびにストアから読む一覧 */
export async function NoteList() {
  await connection();
  const notes = await notesStore.list();
  return (
    <ul className="list-disc pl-6 text-sm">
      {notes.map((note, index) => (
        // メモは末尾に足すだけで並べ替えないので、インデックスを key にしても表示はずれない
        // biome-ignore lint/suspicious/noArrayIndexKey: 上のコメントのとおり
        <li key={index}>{note}</li>
      ))}
    </ul>
  );
}

function NoteForm({
  action,
  label,
}: {
  action: (formData: FormData) => Promise<void>;
  label: string;
}) {
  return (
    // Server Action を action に渡すと、送信時にサーバーでその関数が実行される
    <form action={action} className="flex items-center gap-2">
      <input
        name="note"
        required
        className="rounded border border-gray-300 px-2 py-1 text-sm"
        placeholder="メモ"
      />
      <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
        {label}
      </button>
    </form>
  );
}

export function NoteForms() {
  return (
    <div className="space-y-2">
      <NoteForm action={addNoteWithoutRefresh} label="追加（refresh なし）" />
      <NoteForm action={addNoteWithRefresh} label="追加（refresh あり）" />
    </div>
  );
}
