import { Suspense, useState, useTransition } from "react";

import { Button } from "../../components/Button";
import { Fallback, Loaded } from "./fakeLoad";

export function NestedBoundaries({ version }: { version: number }) {
  return (
    <Suspense fallback={<Fallback>ページ全体を読み込み中…</Fallback>}>
      <div className="space-y-1">
        <Loaded name={`見出し #${version}`} ms={500} />
        <Suspense fallback={<Fallback>本文を読み込み中…</Fallback>}>
          <Loaded name={`本文 #${version}`} ms={1500} />
        </Suspense>
        <Suspense fallback={<Fallback>コメントを読み込み中…</Fallback>}>
          <Loaded name={`コメント #${version}`} ms={2500} />
        </Suspense>
      </div>
    </Suspense>
  );
}

function Profile({ userId }: { userId: number }) {
  return <Loaded name={`ユーザー ${userId} のプロフィール`} ms={1000} />;
}

export function ProfileSwitcher() {
  const [userId, setUserId] = useState(1);
  const [usesTransition, setUsesTransition] = useState(false);
  const [isPending, startTransition] = useTransition();

  const next = () => {
    const nextId = userId + 1;
    if (usesTransition) {
      startTransition(() => setUserId(nextId));
    } else {
      setUserId(nextId);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <Button onClick={next}>次のユーザー</Button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={usesTransition}
            onChange={(event) => setUsesTransition(event.target.checked)}
          />
          startTransition で切り替える
        </label>
      </div>
      <div className={isPending ? "opacity-50" : ""}>
        <Suspense fallback={<Fallback>プロフィールを読み込み中…</Fallback>}>
          <Profile userId={userId} />
        </Suspense>
      </div>
    </div>
  );
}
