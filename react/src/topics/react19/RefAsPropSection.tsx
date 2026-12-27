import { TopicSection } from "../../components/TopicSection";
import { RefAsProp } from "./RefAsProp";
import sourceCode from "./RefAsProp.tsx?raw";

export function RefAsPropSection() {
  return (
    <TopicSection
      source={{ fileName: "RefAsProp.tsx", code: sourceCode }}
      title="ref を props として渡す、ref のコールバックの後片付け"
      description={
        <>
          <p>
            <code>TextInput</code> は <code>forwardRef</code> を使わず、<code>ref</code> を他の
            props と同じように受け取って input に渡している。親はその ref で input
            にフォーカスできる。
          </p>
          <p>
            ref にコールバックを渡すと、要素ができたときに呼ばれる。React 19
            からは、コールバックが返した関数が、要素が消えるときに後片付けとして呼ばれる。下の
            textarea では、大きさの監視をその後片付けで止めている。
          </p>
        </>
      }
    >
      <RefAsProp />
    </TopicSection>
  );
}
