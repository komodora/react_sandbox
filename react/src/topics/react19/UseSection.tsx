import { Suspense, use, useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { fetchUser, type User } from "./fakeApi";
import sourceCode from "./UseSection.tsx?raw";

function UserName({ userPromise }: { userPromise: Promise<User> }) {
  const user = use(userPromise);
  return <p>名前: {user.name}</p>;
}

export function UseSection() {
  const [userPromise, setUserPromise] = useState<Promise<User> | null>(null);

  return (
    <TopicSection
      source={{ fileName: "UseSection.tsx", code: sourceCode }}
      title="use：Promise の結果を描画の中で読む"
      description={
        <>
          <p>
            ボタンを押すと、1 秒かかるユーザー取得を始め、その Promise を state に入れる。子は{" "}
            <code>use(userPromise)</code> で結果を読む。解決するまでは子が「中断」し、いちばん近い
            Suspense の fallback が表示される。
          </p>
          <p>
            Promise は描画の外（イベントハンドラ）で作って渡す。描画の中で毎回 Promise
            を作ると、描画のたびに新しい Promise になり、いつまでも解決を待ち続けてしまう。
          </p>
        </>
      }
    >
      <div className="flex gap-2">
        {[1, 2, 3].map((id) => (
          <Button key={id} onClick={() => setUserPromise(fetchUser(id))}>
            id {id} を取得
          </Button>
        ))}
      </div>
      <div className="mt-3">
        {userPromise ? (
          <Suspense fallback={<p className="text-gray-500">読み込み中…</p>}>
            <UserName userPromise={userPromise} />
          </Suspense>
        ) : (
          <p className="text-gray-500">まだ取得していない</p>
        )}
      </div>
    </TopicSection>
  );
}
