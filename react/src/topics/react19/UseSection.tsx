import { TopicSection } from "../../components/TopicSection";
import { UserLoader } from "./UserLoader";
import sourceCode from "./UserLoader.tsx?raw";

export function UseSection() {
  return (
    <TopicSection
      source={{ fileName: "UserLoader.tsx", code: sourceCode }}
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
      <UserLoader />
    </TopicSection>
  );
}
