import { SuspenseSection } from "./SuspenseSection";
import { UseDeferredValueSection } from "./UseDeferredValueSection";
import { UseTransitionSection } from "./UseTransitionSection";

export function ConcurrentTopic() {
  return (
    <>
      <UseTransitionSection />
      <UseDeferredValueSection />
      <SuspenseSection />
    </>
  );
}
