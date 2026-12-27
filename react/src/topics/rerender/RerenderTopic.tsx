import { MemoSection } from "./MemoSection";
import { ReactCompilerSection } from "./ReactCompilerSection";
import { RerenderTriggerSection } from "./RerenderTriggerSection";
import { UseMemoSection } from "./UseMemoSection";

export function RerenderTopic() {
  return (
    <>
      <RerenderTriggerSection />
      <MemoSection />
      <UseMemoSection />
      <ReactCompilerSection />
    </>
  );
}
