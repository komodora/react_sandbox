"use server";

import { revalidateTag, updateTag } from "next/cache";

import { todosStore } from "@/lib/memoryStore";

export async function addTodoWithUpdateTag(formData: FormData) {
  await todosStore.add(String(formData.get("todo")));
  // タグの付いたキャッシュをすぐに捨てる。追加した本人は、次の表示で必ず新しい一覧を見る
  updateTag("todos");
}

export async function addTodoWithRevalidateTag(formData: FormData) {
  await todosStore.add(String(formData.get("todo")));
  // タグの付いたキャッシュを古い扱いにする。次の表示ではまず古い一覧を返し、裏で作り直す
  revalidateTag("todos", "max");
}
