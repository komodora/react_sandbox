import { TopicSection } from "../../components/TopicSection";
import { TabbedEditor } from "./TabbedEditor";
import sourceCode from "./TabbedEditor.tsx?raw";

export function ActivitySection() {
  return (
    <TopicSection
      source={{ fileName: "TabbedEditor.tsx", code: sourceCode }}
      title="Activity：隠しても state を残す"
      description={
        <>
          <p>
            どちらも、編集欄に何か書いてからプレビューに切り替え、編集に戻してみる。条件付きで描画する方は、Editor
            が画面から消えるたびに state も捨てられ、書いた内容が消える。
          </p>
          <p>
            <code>{'<Activity mode="hidden">'}</code> で隠す方は、見えなくなるだけで state
            は残るので、戻ると書いた内容がそのままある。隠している間は Effect
            が後片付けされ、表示に戻すと開始し直す（ログで確かめられる）。隠れている部分の描画は、見えている部分より後回しにされる。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <TabbedEditor usesActivity={false} />
        <TabbedEditor usesActivity />
      </div>
    </TopicSection>
  );
}
