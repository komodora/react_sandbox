import { useInfiniteQuery } from "@tanstack/react-query";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import { fetchPage } from "./fakeServer";
import sourceCode from "./InfiniteQuerySection.tsx?raw";
import { RequestLog } from "./RequestLog";

export function InfiniteQuerySection() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useInfiniteQuery({
    queryKey: ["items"],
    queryFn: ({ pageParam }) => fetchPage(pageParam),
    initialPageParam: 0,
    // null を返すと、次のページはないと判断される
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  return (
    <TopicSection
      source={{ fileName: "InfiniteQuerySection.tsx", code: sourceCode }}
      title="useInfiniteQuery：ページを継ぎ足して読む"
      description={
        <>
          <p>
            「もっと読む」を押すたびに次の 5
            件を取得し、前のページの後ろに継ぎ足す。取得したページは <code>data.pages</code>{" "}
            に配列で溜まる。
          </p>
          <p>
            次に何を取得するかは <code>getNextPageParam</code> が最後のページから決める。全 20
            件を読み終えると <code>hasNextPage</code> が false になり、ボタンが消える。
          </p>
        </>
      }
    >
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
      <RequestLog />
    </TopicSection>
  );
}
