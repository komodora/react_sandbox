import { RefAsPropSection } from "./RefAsPropSection";
import { UseActionStateSection } from "./UseActionStateSection";
import { UseFormStatusSection } from "./UseFormStatusSection";
import { UseOptimisticSection } from "./UseOptimisticSection";
import { UseSection } from "./UseSection";

export function React19Topic() {
  return (
    <>
      <UseSection />
      <UseActionStateSection />
      <UseFormStatusSection />
      <UseOptimisticSection />
      <RefAsPropSection />
    </>
  );
}
