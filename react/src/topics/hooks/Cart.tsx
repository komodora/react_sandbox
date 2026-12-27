import { useReducer } from "react";

import { Button } from "../../components/Button";

export type CartItem = { name: string; quantity: number };

export type CartAction =
  { type: "added"; name: string } | { type: "removed"; name: string } | { type: "cleared" };

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "added": {
      const exists = items.some((item) => item.name === action.name);
      if (!exists) {
        return [...items, { name: action.name, quantity: 1 }];
      }
      return items.map((item) =>
        item.name === action.name ? { ...item, quantity: item.quantity + 1 } : item,
      );
    }
    case "removed":
      return items
        .map((item) =>
          item.name === action.name ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0);
    case "cleared":
      return [];
  }
}

const products = ["りんご", "みかん", "ぶどう"];

export function Cart() {
  const [items, dispatch] = useReducer(cartReducer, []);

  return (
    <>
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
        {items.length === 0 && <li>カートは空</li>}
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-3">
            {item.name} × {item.quantity}
            <Button
              variant="secondary"
              onClick={() => dispatch({ type: "removed", name: item.name })}
            >
              1 つ減らす
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
