"use server";

import { refresh } from "next/cache";

import { notesStore } from "@/lib/memoryStore";

export async function addNoteWithoutRefresh(formData: FormData) {
  await notesStore.add(String(formData.get("note")));
}

export async function addNoteWithRefresh(formData: FormData) {
  await notesStore.add(String(formData.get("note")));
  // 今のページの動的な部分を、サーバーで描画し直して画面に反映する
  refresh();
}
