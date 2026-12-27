export function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export type User = { id: number; name: string };

const users: User[] = [
  { id: 1, name: "山田 太郎" },
  { id: 2, name: "佐藤 花子" },
  { id: 3, name: "鈴木 一郎" },
];

export async function fetchUser(id: number): Promise<User> {
  await wait(1000);
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new Error(`id ${id} のユーザーは見つからない`);
  }
  return user;
}

/** 名前に「失敗」を含むと、保存に失敗したことにする */
export async function saveName(name: string): Promise<string> {
  await wait(1000);
  if (name.includes("失敗")) {
    throw new Error("保存に失敗した");
  }
  return name;
}
