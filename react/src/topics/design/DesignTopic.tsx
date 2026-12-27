import { CompoundSection } from "./CompoundSection";
import { ControlledSection } from "./ControlledSection";
import { HeadlessSection } from "./HeadlessSection";

export function DesignTopic() {
  return (
    <>
      <CompoundSection />
      <HeadlessSection />
      <ControlledSection />
    </>
  );
}
