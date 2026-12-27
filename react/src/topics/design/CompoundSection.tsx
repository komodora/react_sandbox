import { RotateCcw } from "lucide-react";

import { TopicSection } from "../../components/TopicSection";
import { Accordion } from "./Accordion";
import sourceCode from "./Accordion.tsx?raw";
import { ConfigAccordion } from "./ConfigAccordion";

export function CompoundSection() {
  return (
    <TopicSection
      source={{ fileName: "Accordion.tsx", code: sourceCode }}
      title="Compound Components：部品を組み合わせて使わせる"
      description={
        <>
          <p>
            左は、見出しと本文を <code>items</code>{" "}
            で渡す作り。使う側は楽だが、「この項目だけアイコンを付けたい」「本文に表を入れたい」となるたびに
            props が増えていく。
          </p>
          <p>
            右は、<code>Accordion</code> / <code>Accordion.Item</code> /{" "}
            <code>Accordion.Trigger</code> / <code>Accordion.Panel</code>{" "}
            を組み合わせて使う作り。どれが開いているかは Context
            で共有するので、使う側は開閉の仕組みを知らずに、中身を自由な JSX で書ける。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <ConfigAccordion
          items={[
            { title: "配送について", body: "3 営業日以内に発送する。" },
            { title: "返品について", body: "到着から 7 日以内なら返品できる。" },
          ]}
        />
        <Accordion>
          <Accordion.Item>
            <Accordion.Trigger>配送について</Accordion.Trigger>
            <Accordion.Panel>3 営業日以内に発送する。</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Trigger>
              <span className="flex items-center gap-1">
                <RotateCcw size={16} aria-hidden />
                返品について
              </span>
            </Accordion.Trigger>
            <Accordion.Panel>
              <table className="w-full text-left">
                <tbody>
                  <tr>
                    <th>期限</th>
                    <td>到着から 7 日以内</td>
                  </tr>
                  <tr>
                    <th>送料</th>
                    <td>お客様負担</td>
                  </tr>
                </tbody>
              </table>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </div>
    </TopicSection>
  );
}
