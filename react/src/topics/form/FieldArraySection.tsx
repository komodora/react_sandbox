import { TopicSection } from "../../components/TopicSection";
import { OrderForm } from "./OrderForm";
import sourceCode from "./OrderForm.tsx?raw";

export function FieldArraySection() {
  return (
    <TopicSection
      source={{ fileName: "OrderForm.tsx", code: sourceCode }}
      title="useFieldArray と useWatch：行を増減できるフォーム"
      description={
        <>
          <p>
            <code>useFieldArray</code> は、配列の欄の追加と削除を扱う。各行の <code>key</code>{" "}
            には、インデックスではなく <code>field.id</code>{" "}
            を使う。途中の行を消しても、入力中の値が別の行にずれない。
          </p>
          <p>
            合計の個数は <code>useWatch</code>{" "}
            で個数の欄を監視して計算している。監視しているコンポーネントだけが再描画されるので、フォーム全体は再描画されない。
          </p>
        </>
      }
    >
      <OrderForm />
    </TopicSection>
  );
}
