import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./TestingSection.tsx?raw";

const testFiles = [
  {
    path: "src/topics/hooks/cartReducer.test.ts",
    what: "reducer は純粋な関数なので、React を使わずに入力と出力だけを確かめる",
  },
  {
    path: "src/topics/hooks/useStopwatch.test.ts",
    what: "renderHook でカスタムフックだけを動かし、偽のタイマーで時間を進める",
  },
  {
    path: "src/topics/design/Rating.test.tsx",
    what: "user-event で実際のクリックに近い操作をし、制御と非制御の違いを確かめる",
  },
  {
    path: "src/topics/misc/ErrorBoundary.test.tsx",
    what: "エラーを投げる子を描画し、代わりの表示とやり直しを確かめる",
  },
];

export function TestingSection() {
  return (
    <TopicSection
      source={{ fileName: "TestingSection.tsx", code: sourceCode }}
      title="テスト：Vitest と Testing Library"
      description={
        <>
          <p>
            テストは画面ではなくコマンドで動かす。ルートで <code>task test</code>{" "}
            を実行すると、Vitest が jsdom（ブラウザの代わり）の上でテストを走らせる。
          </p>
          <p>
            Testing Library は、要素を役割（<code>getByRole</code>
            ）や表示されている文字で探す。クラス名や state
            などの内部の作りではなく、使う人から見た振る舞いを確かめるので、作りを変えてもテストが壊れにくい。
          </p>
        </>
      }
    >
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-300">
            <th className="py-1 pr-3">ファイル</th>
            <th className="py-1">確かめ方</th>
          </tr>
        </thead>
        <tbody>
          {testFiles.map((file) => (
            <tr key={file.path} className="border-b border-gray-200 align-top">
              <td className="py-1 pr-3 font-mono text-xs">{file.path}</td>
              <td className="py-1">{file.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TopicSection>
  );
}
