import { useInfiniteQuery } from "@tanstack/react-query";

import { Button } from "../../components/Button";
import { fetchPage } from "./fakeServer";

export function InfiniteItems() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useInfiniteQuery({
    queryKey: ["items"],
    queryFn: ({ pageParam }) => fetchPage(pageParam),
    initialPageParam: 0,
    // null を返すと、次のページはないと判断される
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  return (
    <>
      {isPending ? (
        <p className="text-sm text-gray-500">読み込み中…</p>
      ) : (
        <ul className="grid grid-cols-5 gap-1 text-sm">
          {data?.pages.flatMap((page) =>
            page.items.map((item) => (
              <li key={item} className="rounded bg-white px-2 py-1">
                {item}
              </li>
            )),
          )}
        </ul>
      )}
      {hasNextPage && (
        <Button className="mt-3" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? "読み込み中…" : "もっと読む"}
        </Button>
      )}
    </>
  );
}
