"use server";

import { redirect } from "next/navigation";

import { wait } from "@/lib/wait";

export type SignupState = { error: string | null; name: string };

export async function signup(_previous: SignupState, formData: FormData): Promise<SignupState> {
  const name = String(formData.get("name") ?? "").trim();
  await wait(800);
  // ブラウザでの検証は回避できるので、サーバーでも必ず検証する
  if (name.length < 2) {
    return { error: "名前は 2 文字以上にする", name };
  }
  if (name === "admin") {
    return { error: "その名前は使えない", name };
  }
  // 成功したら、別のページへ移動させる。redirect は例外を投げるので、これより後は実行されない
  redirect(`/topics/mutations/done?name=${encodeURIComponent(name)}`);
}
