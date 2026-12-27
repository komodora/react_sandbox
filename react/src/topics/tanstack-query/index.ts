import type { Topic } from "../Topic";
import { TanStackQueryTopic } from "./TanStackQueryTopic";

export const tanstackQueryTopic: Topic = {
  slug: "tanstack-query",
  title: "TanStack Query",
  summary:
    "useQuery のキャッシュと staleTime、重複の排除、useMutation と invalidateQueries、useInfiniteQuery を、サーバーに届いたリクエストを見ながら確かめる。右下のボタンで Devtools を開ける。",
  Component: TanStackQueryTopic,
};
