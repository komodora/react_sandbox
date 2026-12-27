import { TopicSection } from "../../components/TopicSection";
import { SearchBox } from "./SearchBox";
import sourceCode from "./SearchBox.tsx?raw";

export function UseDeferredValueSection() {
  return (
    <TopicSection
      source={{ fileName: "SearchBox.tsx", code: sourceCode }}
      title="useDeferredValue：値の反映を一部だけ遅らせる"
      description={
        <>
          <p>
            入力した文字で、描画に約 250ms かかる一覧を作り直す。useDeferredValue
            なしでは、一覧の描画が終わるまで入力欄にも文字が出ず、打つたびに引っかかる。
          </p>
          <p>
            useDeferredValue ありでは、入力欄にはすぐ文字が出て、一覧は少し遅れて追いつく。
            <code>useDeferredValue(query)</code>{" "}
            は、急ぎの描画では前回の値を返し、裏で新しい値での描画を進める。一覧を memo
            で包んでいるのは、前回の値のまま描画するときに一覧の描画を飛ばすため。
          </p>
          <p>
            useTransition は state を更新する側で使い、useDeferredValue
            は値を受け取る側で使う。更新する処理に手が届かないときは useDeferredValue を使う。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <SearchBox defers={false} />
        <SearchBox defers />
      </div>
    </TopicSection>
  );
}
