import { TopicSection } from "../../components/TopicSection";
import { SettingsContexts } from "./SettingsContexts";
import sourceCode from "./SettingsContexts.tsx?raw";

export function ContextSection() {
  return (
    <TopicSection
      source={{ fileName: "SettingsContexts.tsx", code: sourceCode }}
      title="Context：値が変わると、使っているコンポーネントがすべて再描画される"
      description={
        <>
          <p>
            左は、名前とテーマを 1 つの Context
            に入れている。名前を変えると、テーマしか使っていないコンポーネントまで再描画される。Context
            の値（オブジェクト）が丸ごと新しくなり、Context
            を読んでいるコンポーネントはすべて再描画されるため。
          </p>
          <p>
            右は、名前とテーマで Context を分けている。名前を変えても、テーマの Context
            を読んでいるコンポーネントは再描画されない。変わる頻度が違う値は Context
            を分けるか、後の節の外部ストアを使う。
          </p>
          <p>
            どちらの Provider も <code>children</code> を外から受け取っているので、Provider の state
            が変わっても、Context を読んでいないコンポーネントは再描画されない。
          </p>
        </>
      }
    >
      <SettingsContexts />
    </TopicSection>
  );
}
