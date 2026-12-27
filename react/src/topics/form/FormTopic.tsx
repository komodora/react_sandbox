import { FieldArraySection } from "./FieldArraySection";
import { RenderComparisonSection } from "./RenderComparisonSection";
import { SchemaSection } from "./SchemaSection";

export function FormTopic() {
  return (
    <>
      <SchemaSection />
      <RenderComparisonSection />
      <FieldArraySection />
    </>
  );
}
