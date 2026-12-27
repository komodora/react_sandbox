import { useState } from "react";

import { Button } from "../../components/Button";

export function UpperCaseInput() {
  const [text, setText] = useState("");
  return (
    <input
      className="rounded border border-gray-300 px-2 py-1"
      placeholder="制御：大文字になる"
      value={text}
      onChange={(event) => setText(event.target.value.toUpperCase())}
    />
  );
}

export function UncontrolledForm() {
  const [submitted, setSubmitted] = useState("");
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("memo")));
      }}
    >
      <input
        name="memo"
        defaultValue="初期値"
        className="rounded border border-gray-300 px-2 py-1"
        placeholder="非制御"
      />
      <Button type="submit">送信</Button>
      <span className="text-sm text-gray-600">送信した値: {submitted || "なし"}</span>
    </form>
  );
}
