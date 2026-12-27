"use client";

import { useState } from "react";

type Result = { status: number; fromProxy: string | null; body: unknown };

const requests = [
  { label: "GET 静的", run: () => fetch("/topics/server-entry/api/static") },
  { label: "GET 動的", run: () => fetch("/topics/server-entry/api/echo?name=花子") },
  {
    label: "POST",
    run: () =>
      fetch("/topics/server-entry/api/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ todo: "牛乳を買う" }),
      }),
  },
];

export function ApiTester() {
  const [result, setResult] = useState<Result | null>(null);
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {requests.map(({ label, run }) => (
          <button
            key={label}
            type="button"
            className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
            onClick={async () => {
              const response = await run();
              setResult({
                status: response.status,
                fromProxy: response.headers.get("x-from-proxy"),
                body: await response.json(),
              });
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {result && (
        <pre className="overflow-x-auto rounded bg-white p-2 text-xs">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
