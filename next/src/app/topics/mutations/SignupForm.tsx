"use client";

import { useActionState } from "react";

import { type SignupState, signup } from "./signupAction";

export function SignupForm() {
  const [state, formAction, isPending] = useActionState<SignupState, FormData>(signup, {
    error: null,
    name: "",
  });
  return (
    <form action={formAction} className="space-y-2">
      <div className="flex items-center gap-2">
        <input
          name="name"
          defaultValue={state.name}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          placeholder="名前（admin は使えない）"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
        >
          {isPending ? "登録中…" : "登録"}
        </button>
      </div>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
