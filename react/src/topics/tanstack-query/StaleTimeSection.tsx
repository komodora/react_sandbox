import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { RequestLog } from "./RequestLog";
import { TodoCount } from "./TodoCount";
import sourceCode from "./TodoCount.tsx?raw";

export function StaleTimeSection() {
  const [shown, setShown] = useState(false);
  const [usesStaleTime, setUsesStaleTime] = useState(false);
  const staleTime = usesStaleTime ? 10_000 : 0;

  return (
    <TopicSection
      source={{ fileName: "TodoCount.tsx", code: sourceCode }}
      title="重複の排除と staleTime"
      description={
        <>
          <p>
            「表示する」を押すと、同じ <code>queryKey</code> を使う 2
            つのコンポーネントが同時に表示される。リクエストは 1
            回しか飛ばない。同じキーの取得が進行中なら、それを共有するため。
          </p>
          <p>
            隠してからもう一度表示すると、staleTime が 0（既定）のときは毎回取得し直す。staleTime を
            10 秒にすると、取得から 10
            秒間はキャッシュを「新しい」とみなし、取得し直さない。あまり変わらないデータは staleTime
            を長めにすると、通信を減らせる。
          </p>
        </>
      }
    >
      <div className="flex items-center gap-3">
        <Button onClick={() => setShown(!shown)}>{shown ? "隠す" : "表示する"}</Button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={usesStaleTime}
            onChange={(event) => setUsesStaleTime(event.target.checked)}
          />
          staleTime を 10 秒にする
        </label>
      </div>
      {shown && (
        <div className="mt-3 space-y-1">
          <TodoCount label="ヘッダーの件数" staleTime={staleTime} />
          <TodoCount label="サイドバーの件数" staleTime={staleTime} />
        </div>
      )}
      <RequestLog />
    </TopicSection>
  );
}
