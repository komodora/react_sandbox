import { ActivitySection } from "./ActivitySection";
import { ErrorBoundarySection } from "./ErrorBoundarySection";
import { PortalSection } from "./PortalSection";
import { TestingSection } from "./TestingSection";

export function MiscTopic() {
  return (
    <>
      <ErrorBoundarySection />
      <PortalSection />
      <ActivitySection />
      <TestingSection />
    </>
  );
}
