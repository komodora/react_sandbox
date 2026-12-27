import { TopicSection } from "../../components/TopicSection";
import { RequestLog } from "./RequestLog";
import { TodoViewer } from "./TodoViewer";
import sourceCode from "./TodoViewer.tsx?raw";

export function UseQuerySection() {
  return (
    <TopicSection
      source={{ fileName: "TodoViewer.tsx", code: sourceCode }}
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
      <TodoViewer />
      <RequestLog />
    </TopicSection>
  );
}
