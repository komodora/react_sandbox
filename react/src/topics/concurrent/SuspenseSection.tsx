import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { NestedBoundaries, ProfileSwitcher } from "./SuspenseBoundaries";
import sourceCode from "./SuspenseBoundaries.tsx?raw";

export function SuspenseSection() {
  const [version, setVersion] = useState(1);

  return (
    <TopicSection
      source={{ fileName: "SuspenseBoundaries.tsx", code: sourceCode }}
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
