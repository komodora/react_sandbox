import { Suspense, use, useState } from "react";

import { Button } from "../../components/Button";
import { fetchUser, type User } from "./fakeApi";

function UserName({ userPromise }: { userPromise: Promise<User> }) {
  const user = use(userPromise);
  return <p>名前: {user.name}</p>;
}

export function UserLoader() {
  const [userPromise, setUserPromise] = useState<Promise<User> | null>(null);

  return (
    <>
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
    </>
  );
}
