import { Suspense, use, useState, useTransition } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./SuspenseSection.tsx?raw";

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// 同じ取得には同じ Promise を返す。描画のたびに Promise を作ると、use がいつまでも解決を待ってしまう
const cache = new Map<string, Promise<string>>();
function load(key: string, ms: number) {
  let promise = cache.get(key);
  if (!promise) {
    promise = wait(ms).then(() => `${key}（${ms}ms）`);
    cache.set(key, promise);
  }
  return promise;
}

function Loaded({ name, ms }: { name: string; ms: number }) {
  const text = use(load(name, ms));
  return <p className="rounded bg-white px-2 py-1">{text}</p>;
}

function Fallback({ children }: { children: string }) {
  return <p className="rounded bg-gray-200 px-2 py-1 text-gray-500">{children}</p>;
}

function NestedBoundaries({ version }: { version: number }) {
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

function ProfileSwitcher() {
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

export function SuspenseSection() {
  const [version, setVersion] = useState(1);

  return (
    <TopicSection
      source={{ fileName: "SuspenseSection.tsx", code: sourceCode }}
      title="Suspense：読み込み中の表示を境界ごとに出し分ける"
      description={
        <>
          <p>
            上の例では、見出し（0.5 秒）、本文（1.5 秒）、コメント（2.5 秒）を別々の Suspense
            で囲んでいる。外側の境界は見出しが揃うまで全体の fallback
            を出し、その後は内側の境界ごとに、読み込めたものから順に表示する。
          </p>
          <p>
            下の例では、すでに表示している内容を読み込み直す。普通に state
            を変えると、表示していたプロフィールが fallback に置き換わってしまう。startTransition
            で切り替えると、React は新しい内容が揃うまで古い内容を表示し続ける。
          </p>
        </>
      }
    >
      <Button variant="secondary" onClick={() => setVersion(version + 1)}>
        読み込み直す
      </Button>
      <div className="mt-3">
        <NestedBoundaries key={version} version={version} />
      </div>
      <hr className="my-4 border-gray-300" />
      <ProfileSwitcher />
    </TopicSection>
  );
}
