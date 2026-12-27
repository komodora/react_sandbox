import { useFormStatus } from "react-dom";

import { wait } from "./fakeApi";

function SubmitButton({ children }: { children: string }) {
  const { pending, data } = useFormStatus();
  const sending = data?.get("message");
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-50"
    >
      {pending ? `「${String(sending)}」を送信中…` : children}
    </button>
  );
}

async function sendMessage(_formData: FormData) {
  await wait(1500);
}

export function MessageForm() {
  return (
    <form action={sendMessage} className="flex items-center gap-2">
      <input
        name="message"
        className="rounded border border-gray-300 px-2 py-1"
        placeholder="メッセージ"
        required
      />
      <SubmitButton>送信</SubmitButton>
    </form>
  );
}
