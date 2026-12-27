import { Suspense } from "react";

import { topics } from "@/app/topics";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { NoteForms, NoteList } from "./Notes";
import { SearchForm } from "./SearchForm";
import { SignupForm } from "./SignupForm";
import { TodoForms, TodoList } from "./Todos";

const dir = "mutations";

function Loading() {
  return <p className="text-sm text-gray-500">読み込み中…</p>;
}

export default function Page({ searchParams }: PageProps<"/topics/mutations">) {
  return (
    <>
      <TopicHeader topic={topics.mutations} />
      <div className="space-y-10">
        <TopicSection
          title="Server Actions と refresh()"
          description={
            <>
              <p>
                ファイルの先頭に <code>"use server"</code> と書いた関数（Server Action）は、form の{" "}
                <code>action</code> に渡すと、送信時にサーバーで実行される。API
                の入り口を自分で作らずに、サーバーのデータを書き換えられる。
              </p>
              <p>
                「refresh
                なし」で追加すると、ストアには入るが画面の一覧は変わらない（再読み込みすると出る）。「refresh
                あり」は、Server Action の中で <code>refresh()</code>{" "}
                を呼び、今のページをサーバーで描画し直して画面に反映する。refresh()
                はキャッシュを捨てないので、キャッシュした一覧には次の節の方法を使う。
              </p>
            </>
          }
          source={[`${dir}/noteActions.ts`, `${dir}/Notes.tsx`]}
        >
          <div className="space-y-3">
            <NoteForms />
            <Suspense fallback={<Loading />}>
              <NoteList />
            </Suspense>
          </div>
        </TopicSection>

        <TopicSection
          title="cacheTag と、updateTag・revalidateTag の違い"
          description={
            <>
              <p>
                一覧は "use cache" でキャッシュし、<code>cacheTag("todos")</code>{" "}
                でタグを付けている。データを書き換えたら、タグを指定してキャッシュを捨てる。
              </p>
              <p>
                <code>updateTag</code> はキャッシュをすぐに捨て、追加した本人に新しい一覧を見せる。
                <code>revalidateTag(tag, "max")</code>{" "}
                はキャッシュを古い扱いにするだけで、次の表示ではまず古い一覧を返し、裏で作り直す。作り直しが終わった後に再読み込みすると、新しい一覧になる（作った時刻で確かめられる）。自分の操作の結果をすぐ見せたいときは
                updateTag、ほかの人の変更を反映するときなどは revalidateTag を使う。タグの代わりに
                URL を指定する <code>revalidatePath</code> もある。
              </p>
            </>
          }
          source={[`${dir}/todoActions.ts`, `${dir}/Todos.tsx`]}
        >
          <div className="space-y-3">
            <TodoForms />
            <TodoList />
          </div>
        </TopicSection>

        <TopicSection
          title="useActionState：サーバーで検証し、成功したら redirect する"
          description={
            <>
              <p>
                Server Action を <code>useActionState</code> に渡すと、戻り値を state
                として受け取れる。サーバーで検証して、エラーなら文言を返し、成功したら{" "}
                <code>redirect()</code> で完了のページへ移動させる。1
                文字や「admin」で送ると、エラーを確かめられる。
              </p>
              <p>
                ブラウザでの検証は利用者が回避できるので、サーバーでも必ず検証する。Server Action
                は、画面から呼ばなくても誰でも呼び出せる公開の入り口になる点にも注意する。
              </p>
            </>
          }
          source={[`${dir}/signupAction.ts`, `${dir}/SignupForm.tsx`]}
        >
          <SignupForm />
        </TopicSection>

        <TopicSection
          title="next/form：検索フォームを、読み込み直さずに送る"
          description={
            <>
              <p>
                <code>next/form</code> の <code>Form</code> に URL を渡すと、送信時に入力を{" "}
                <code>?q=...</code>{" "}
                として付けたページへ、ページ全体を読み込み直さずに移動する。普通の form
                と同じように書けて、Link と同じように移動先を先読みする。
              </p>
              <p>
                データを書き換えるのではなく、URL の検索条件を変えるためのフォームに向いている。
              </p>
            </>
          }
          source={`${dir}/SearchForm.tsx`}
        >
          <SearchForm searchParams={searchParams} />
        </TopicSection>
      </div>
    </>
  );
}
