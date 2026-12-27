import { describe, expect, it } from "vitest";

import { type CartItem, cartReducer } from "./cartReducer";

describe("cartReducer", () => {
  it("カートにない商品を追加すると、個数 1 で末尾に入る", () => {
    const items: CartItem[] = [{ name: "りんご", quantity: 1 }];
    expect(cartReducer(items, { type: "added", name: "みかん" })).toEqual([
      { name: "りんご", quantity: 1 },
      { name: "みかん", quantity: 1 },
    ]);
  });

  it("カートにある商品を追加すると、その商品の個数だけが 1 増える", () => {
    const items: CartItem[] = [
      { name: "りんご", quantity: 1 },
      { name: "みかん", quantity: 2 },
    ];
    expect(cartReducer(items, { type: "added", name: "みかん" })).toEqual([
      { name: "りんご", quantity: 1 },
      { name: "みかん", quantity: 3 },
    ]);
  });

  it("個数が 1 の商品を減らすと、カートから消える", () => {
    const items: CartItem[] = [{ name: "りんご", quantity: 1 }];
    expect(cartReducer(items, { type: "removed", name: "りんご" })).toEqual([]);
  });

  it("元の配列を書き換えずに、新しい配列を返す", () => {
    const items: CartItem[] = [{ name: "りんご", quantity: 1 }];
    const next = cartReducer(items, { type: "added", name: "りんご" });
    expect(items).toEqual([{ name: "りんご", quantity: 1 }]);
    expect(next).not.toBe(items);
  });
});
