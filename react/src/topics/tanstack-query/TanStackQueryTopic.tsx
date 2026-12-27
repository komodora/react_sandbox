import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { InfiniteQuerySection } from "./InfiniteQuerySection";
import { MutationSection } from "./MutationSection";
import { StaleTimeSection } from "./StaleTimeSection";
import { UseQuerySection } from "./UseQuerySection";

// 他のネタに影響しないよう、このネタの中だけで使う QueryClient を作る
const queryClient = new QueryClient();

export function TanStackQueryTopic() {
  return (
    <QueryClientProvider client={queryClient}>
      <UseQuerySection />
      <StaleTimeSection />
      <MutationSection />
      <InfiniteQuerySection />
      <ReactQueryDevtools buttonPosition="bottom-right" />
    </QueryClientProvider>
  );
}
