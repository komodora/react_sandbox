import { ContextSection } from "./ContextSection";
import { JotaiSection } from "./JotaiSection";
import { UseSyncExternalStoreSection } from "./UseSyncExternalStoreSection";
import { ZustandSection } from "./ZustandSection";

export function StateTopic() {
  return (
    <>
      <ContextSection />
      <UseSyncExternalStoreSection />
      <ZustandSection />
      <JotaiSection />
    </>
  );
}
