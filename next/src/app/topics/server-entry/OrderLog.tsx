import { connection } from "next/server";

import { logStore } from "@/lib/memoryStore";

import { placeOrder } from "./orderActions";

export async function OrderLog() {
  await connection();
  const logs = await logStore.list();
  return (
    <ul className="list-disc pl-6 text-sm">
      {logs.map((log) => (
        <li key={log}>{log}</li>
      ))}
      {logs.length === 0 && <li className="text-gray-500">まだ記録がない</li>}
    </ul>
  );
}

export function OrderForm() {
  return (
    <form action={placeOrder}>
      <button type="submit" className="rounded bg-blue-600 px-3 py-1 text-sm text-white">
        注文する
      </button>
    </form>
  );
}
