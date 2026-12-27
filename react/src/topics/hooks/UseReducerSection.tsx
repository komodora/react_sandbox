import { useReducer } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { cartReducer } from "./cartReducer";
import sourceCode from "./UseReducerSection.tsx?raw";

const products = ["りんご", "みかん", "ぶどう"];

export function UseReducerSection() {
  const [items, dispatch] = useReducer(cartReducer, []);

  return (
    <TopicSection
      source={{ fileName: "UseReducerSection.tsx", code: sourceCode }}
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
      <div className="flex flex-wrap gap-2">
        {products.map((name) => (
          <Button key={name} onClick={() => dispatch({ type: "added", name })}>
            {name}を追加
          </Button>
        ))}
        <Button variant="secondary" onClick={() => dispatch({ type: "cleared" })}>
          空にする
        </Button>
      </div>
      <ul className="mt-3 space-y-1">
        {items.length === 0 && <li className="text-gray-500">カートは空</li>}
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-3">
            <span>
              {item.name} × {item.quantity}
            </span>
            <Button
              variant="secondary"
              onClick={() => dispatch({ type: "removed", name: item.name })}
            >
              1 つ減らす
            </Button>
          </li>
        ))}
      </ul>
    </TopicSection>
  );
}
