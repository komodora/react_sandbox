import { useActionState } from "react";

import { TopicSection } from "../../components/TopicSection";
import { saveName } from "./fakeApi";
import sourceCode from "./UseActionStateSection.tsx?raw";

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

export function UseActionStateSection() {
  const [state, formAction, isPending] = useActionState(saveNameAction, {
    savedName: null,
    error: null,
  });

  return (
    <TopicSection
      source={{ fileName: "UseActionStateSection.tsx", code: sourceCode }}
      title="Actions と useActionState：送信中と結果の state をまとめて扱う"
      description={
        <>
          <p>
            <code>{"<form action={formAction}>"}</code>{" "}
            に非同期関数を渡すと、送信時にその関数が呼ばれる。useActionState は、関数の戻り値を次の
            state にし、実行中かどうかを <code>isPending</code> で教えてくれる。
          </p>
          <p>
            自分で <code>useState</code> を 3 つ（結果、エラー、送信中）用意して{" "}
            <code>onSubmit</code> で切り替える書き方と比べて、送信の流れを 1
            つの関数にまとめられる。名前に「失敗」を含めると、エラーの表示を確かめられる。
          </p>
          <p>
            送信が終わると入力欄が空に戻る。form の action に関数を渡すと、送信後に React
            がフォームをリセットするため。
          </p>
        </>
      }
    >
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
    </TopicSection>
  );
}
