import { useQuery } from "@tanstack/react-query";

import { fetchTodos } from "./fakeServer";

export function TodoCount({ label, staleTime }: { label: string; staleTime: number }) {
  const { data, isFetching } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
    staleTime,
  });
  return (
    <p className="text-sm">
      {label}: {data ? `${data.length} 件` : "読み込み中…"}
      {isFetching && data && "（取得し直し中）"}
    </p>
  );
}
