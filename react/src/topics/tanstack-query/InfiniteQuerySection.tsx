import { TopicSection } from "../../components/TopicSection";
import { InfiniteItems } from "./InfiniteItems";
import sourceCode from "./InfiniteItems.tsx?raw";
import { RequestLog } from "./RequestLog";

export function InfiniteQuerySection() {
  return (
    <TopicSection
      source={{ fileName: "InfiniteItems.tsx", code: sourceCode }}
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
      <InfiniteItems />
      <RequestLog />
    </TopicSection>
  );
}
