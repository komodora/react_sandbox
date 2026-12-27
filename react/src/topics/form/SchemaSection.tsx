import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { TopicSection } from "../../components/TopicSection";
import { FieldError } from "./FieldError";
import sourceCode from "./SchemaSection.tsx?raw";

const signupSchema = z
  .object({
    name: z.string().min(1, "名前を入力する"),
    email: z.email("メールアドレスの形式で入力する"),
    age: z.number("数字で入力する").int("整数で入力する").min(18, "18 歳以上だけ登録できる"),
    password: z.string().min(8, "8 文字以上にする"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "パスワードが一致しない",
  });

/** スキーマから型を作るので、入力の型と検証の規則を二重に書かずに済む */
type SignupValues = z.infer<typeof signupSchema>;

const inputClassName = "w-full rounded border border-gray-300 px-2 py-1";

export function SchemaSection() {
  const [submitted, setSubmitted] = useState<SignupValues | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    // 最初の送信までは送信時に、それ以降は入力のたびに検証する
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: SignupValues) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(values);
  };

  return (
    <TopicSection
      source={{ fileName: "SchemaSection.tsx", code: sourceCode }}
      title="React Hook Form と Zod：スキーマで検証する"
      description={
        <>
          <p>
            検証の規則を Zod のスキーマ <code>signupSchema</code> にまとめ、<code>zodResolver</code>{" "}
            で React Hook Form
            に渡している。フォームの型もスキーマから作るので、規則と型がずれない。
          </p>
          <p>
            何も入力せずに送信すると、各欄にエラーが出る。一度送信した後は、入力するたびに検証し直されてエラーが消えていく。
          </p>
          <p>
            「パスワード（確認）」のように複数の欄にまたがる規則は <code>refine</code>{" "}
            で書き、エラーを出す欄を <code>path</code> で指定する。refine
            は他の欄の検証がすべて通ってから実行されるので、確認欄のエラーは、ほかの欄を正しく埋めてから出る。
          </p>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="grid max-w-md gap-3" noValidate>
        <label className="space-y-1 text-sm">
          名前
          <input {...register("name")} className={inputClassName} />
          <FieldError message={errors.name?.message} />
        </label>
        <label className="space-y-1 text-sm">
          メールアドレス
          <input {...register("email")} type="email" className={inputClassName} />
          <FieldError message={errors.email?.message} />
        </label>
        <label className="space-y-1 text-sm">
          年齢
          <input
            {...register("age", { valueAsNumber: true })}
            type="number"
            className={inputClassName}
          />
          <FieldError message={errors.age?.message} />
        </label>
        <label className="space-y-1 text-sm">
          パスワード
          <input {...register("password")} type="password" className={inputClassName} />
          <FieldError message={errors.password?.message} />
        </label>
        <label className="space-y-1 text-sm">
          パスワード（確認）
          <input {...register("confirmPassword")} type="password" className={inputClassName} />
          <FieldError message={errors.confirmPassword?.message} />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
        >
          {isSubmitting ? "登録中…" : "登録"}
        </button>
      </form>
      {submitted && (
        <pre className="mt-3 rounded bg-white p-2 text-xs">
          {JSON.stringify({ ...submitted, password: "***", confirmPassword: "***" }, null, 2)}
        </pre>
      )}
    </TopicSection>
  );
}
