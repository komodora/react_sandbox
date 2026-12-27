import { CustomHookSection } from "./CustomHookSection";
import { EffectTimingSection } from "./EffectTimingSection";
import { UseEffectEventSection } from "./UseEffectEventSection";
import { UseReducerSection } from "./UseReducerSection";
import { UseRefSection } from "./UseRefSection";
import { UseStateSection } from "./UseStateSection";

export function HooksTopic() {
  return (
    <>
      <UseStateSection />
      <UseReducerSection />
      <UseRefSection />
      <EffectTimingSection />
      <UseEffectEventSection />
      <CustomHookSection />
    </>
  );
}
