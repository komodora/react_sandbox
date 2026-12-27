import { TopicSection } from "../../components/TopicSection";
import { Cart } from "./Cart";
import sourceCode from "./Cart.tsx?raw";

export function UseReducerSection() {
  return (
    <TopicSection
      source={{ fileName: "Cart.tsx", code: sourceCode }}
      title="useReducer：更新の手順を 1 か所にまとめる"
      description={
        <>
          <p>
            カートの state を「何が起きたか」を表す action で更新する。追加と削除の手順は{" "}
            <code>cartReducer</code> にまとまっていて、コンポーネント側は <code>dispatch</code>{" "}
            を呼ぶだけになる。
          </p>
          <p>
            reducer は React に依存しない純粋な関数なので、単体でテストしやすい。更新の種類が増えて{" "}
            <code>useState</code> の setter があちこちに散らばり始めたら、切り替えどき。
          </p>
        </>
      }
    >
      <Cart />
    </TopicSection>
  );
}
