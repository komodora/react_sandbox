import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "../../components/Button";
import { fetchTodo } from "./fakeServer";

export function TodoViewer() {
  const [id, setId] = useState(1);
  const { data, error, isPending, isFetching } = useQuery({
    queryKey: ["todo", id],
    queryFn: () => fetchTodo(id),
  });

  return (
    <>
      <div className="flex gap-2">
        {[1, 2, 3].map((n) => (
          <Button key={n} variant={n === id ? "primary" : "secondary"} onClick={() => setId(n)}>
            id {n}
          </Button>
        ))}
      </div>
      <div className="mt-3 space-y-1 text-sm">
        <p>
          isPending: <code>{String(isPending)}</code> / isFetching:{" "}
          <code>{String(isFetching)}</code>
        </p>
        {isPending && <p className="text-gray-500">読み込み中…</p>}
        {error && <p className="text-red-600">{error.message}</p>}
        {data && <p className="text-base font-bold">{data.title}</p>}
      </div>
    </>
  );
}
