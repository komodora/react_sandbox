import { useActionState } from "react";

import { saveName } from "./fakeApi";

type State = { savedName: string | null; error: string | null };

async function saveNameAction(previous: State, formData: FormData): Promise<State> {
  const name = String(formData.get("name") ?? "");
  try {
    const savedName = await saveName(name);
    return { savedName, error: null };
  } catch (error) {
    return { ...previous, error: error instanceof Error ? error.message : String(error) };
  }
}

export function NameForm() {
  const [state, formAction, isPending] = useActionState(saveNameAction, {
    savedName: null,
    error: null,
  });

  return (
    <>
      <form action={formAction} className="flex items-center gap-2">
        <input
          name="name"
          className="rounded border border-gray-300 px-2 py-1"
          placeholder="名前"
          required
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
        >
          {isPending ? "保存中…" : "保存"}
        </button>
      </form>
      <div className="mt-3 space-y-1 text-sm">
        <p>保存済みの名前: {state.savedName ?? "なし"}</p>
        {state.error && <p className="text-red-600">{state.error}</p>}
      </div>
    </>
  );
}
