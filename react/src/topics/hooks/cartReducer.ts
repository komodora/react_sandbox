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
