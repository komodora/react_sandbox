import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { fetchTodo } from "./fakeServer";
import { RequestLog } from "./RequestLog";
import sourceCode from "./UseQuerySection.tsx?raw";

export function UseQuerySection() {
  const [id, setId] = useState(1);
  const { data, error, isPending, isFetching } = useQuery({
    queryKey: ["todo", id],
    queryFn: () => fetchTodo(id),
  });

  return (
    <TopicSection
      source={{ fileName: "UseQuerySection.tsx", code: sourceCode }}
      title="useQuery：取得した結果をキャッシュする"
      description={
        <>
          <p>
            <code>queryKey</code> ごとに、取得した結果をキャッシュする。id 1 → id 2 → id 1
            と切り替えると、2 回目の id 1
            はキャッシュがあるので「読み込み中」を出さずにすぐ表示される。
          </p>
          <p>
            ただし、キャッシュは取得した瞬間から「古い（stale）」扱いになるので、表示したうえで裏で取得し直す（リクエストの記録で確かめられる）。
            <code>isPending</code> は「まだ一度もデータがない」、<code>isFetching</code>{" "}
            は「今取得している」を表す。id 3 は存在しないので、エラーになる（既定で 3
            回やり直すので、エラーが出るまで少しかかる）。
          </p>
        </>
      }
    >
      <div className="flex gap-2">
        {[1, 2, 3].map((n) => (
          <Button key={n} variant={n === id ? "primary" : "secondary"} onClick={() => setId(n)}>
            id {n}
          </Button>
        ))}
      </div>
      <div className="mt-3 space-y-1 text-sm">
        <p>
          isPending: <code>{String(isPending)}</code> / isFetching:{" "}
          <code>{String(isFetching)}</code>
        </p>
        {isPending && <p className="text-gray-500">読み込み中…</p>}
        {error && <p className="text-red-600">{error.message}</p>}
        {data && <p className="text-base font-bold">{data.title}</p>}
      </div>
      <RequestLog />
    </TopicSection>
  );
}
