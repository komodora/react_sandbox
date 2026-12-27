import { topics } from "@/app/topics";
import { TopicHeader } from "@/components/TopicHeader";
import { TopicSection } from "@/components/TopicSection";

import { ContextDemo } from "./ContextDemo";
import { Interleaving } from "./Interleaving";
import { LikeButton } from "./LikeButton";
import { PassingProps } from "./PassingProps";
import { ServerInfo } from "./ServerInfo";
import { maskedApiKey } from "./secret";

const dir = "server-client";

export default function Page() {
  return (
    <>
      <TopicHeader topic={topics.serverClient} />
      <div className="space-y-10">
        <TopicSection
          title="Server Component と Client Component"
          description={
            <>
              <p>
                App Router のコンポーネントは、何も書かなければ Server Component
                になる。サーバーでだけ動くので、Node.js
                の情報やファイルを直接読め、コードはブラウザに送られない。
              </p>
              <p>
                state やイベントハンドラ、ブラウザの API を使う部品は、ファイルの先頭に{" "}
                <code>"use client"</code> を書いて Client Component にする。こちらもサーバーで HTML
                は作られるが、コードがブラウザに送られて、そこで動くようになる。
              </p>
            </>
          }
          source={[`${dir}/ServerInfo.tsx`, `${dir}/LikeButton.tsx`]}
        >
          <div className="grid gap-3 md:grid-cols-2">
            <ServerInfo />
            <LikeButton />
          </div>
        </TopicSection>

        <TopicSection
          title="Server から Client に渡せる props"
          description={
            <>
              <p>
                Server Component から Client Component に渡す props
                は、ネットワーク越しに送るため直列化（シリアライズ）される。 JSON にできない
                Date、Set、Map、bigint、Promise も、型を保ったまま届く。
              </p>
              <p>
                関数は渡せない（Server Actions だけは例外で、後のネタで扱う）。また、渡した props
                はページの HTML に埋め込まれるので、Client Component が使う項目だけを渡す。
              </p>
            </>
          }
          source={`${dir}/PassingProps.tsx`}
        >
          <PassingProps />
        </TopicSection>

        <TopicSection
          title="Client Component の中に Server Component を入れる"
          description={
            <>
              <p>
                開閉の state を持つ <code>Collapsible</code> は Client Component
                だが、中身の一覧はサーバーのフォルダを読む Server Component。Client Component
                のファイルで Server Component を import することはできないので、両方を Server
                Component の側で組み立て、<code>children</code> として渡す。
              </p>
              <p>
                開閉してもサーバーへの問い合わせは起きない。children
                はサーバーで描画済みのものが届いており、Collapsible はそれを出し入れしているだけ。
              </p>
            </>
          }
          source={`${dir}/Interleaving.tsx`}
        >
          <Interleaving />
        </TopicSection>

        <TopicSection
          title="Context は Client Component の Provider で包む"
          description={
            <>
              <p>
                Context は Server Component では作れず、読めない。そのため、Provider を Client
                Component にして、Server Component から使う。Provider が <code>children</code>{" "}
                を受け取る形にしておけば、その中に Server Component をそのまま置ける。
              </p>
              <p>
                テーマを切り替えると、Context を読む Client Component だけが描画し直され、中の
                Server Component はサーバーで作った内容のまま残る。
              </p>
            </>
          }
          source={`${dir}/ThemeContext.tsx`}
        >
          <ContextDemo />
        </TopicSection>

        <TopicSection
          title="server-only：サーバー専用のコードを守る"
          description={
            <>
              <p>
                モジュールの先頭で <code>import "server-only"</code> と書くと、そのモジュールを
                Client Component から import
                したときにビルドがエラーで止まる。秘密の値を扱うコードが、うっかりブラウザに送られるのを防げる。
              </p>
              <p>
                下の値は、サーバーで秘密の値を伏せてから表示している。環境変数も同じ考え方で、名前が{" "}
                <code>NEXT_PUBLIC_</code>{" "}
                で始まるものだけがブラウザ向けのコードに埋め込まれ、それ以外はサーバーでしか読めない。
              </p>
            </>
          }
          source={`${dir}/secret.ts`}
        >
          <p className="text-sm">
            伏せた API キー: <code>{maskedApiKey()}</code>
          </p>
        </TopicSection>
      </div>
    </>
  );
}
