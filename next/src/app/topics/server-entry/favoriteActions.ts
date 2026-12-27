"use server";

import { cookies } from "next/headers";

export async function setFavorite(formData: FormData) {
  // cookie は、描画が始まると書き込めないので、Server Action か Route Handler で書く
  (await cookies()).set("favorite", String(formData.get("favorite")), { maxAge: 60 * 60 });
  // cookie を書き換えると、今のページが自動でサーバーで描画し直される
}

export async function clearFavorite() {
  (await cookies()).delete("favorite");
}
