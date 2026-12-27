import { useEffect, useLayoutEffect, useState } from "react";

import { Button } from "../../components/Button";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./EffectTimingSection.tsx?raw";

/** 重い計測処理の代わりに、指定した時間だけメインスレッドを止める */
function blockFor(ms: number) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    // 何もしない
  }
}

function MeasuredWithEffect() {
  const [measured, setMeasured] = useState(false);
  useEffect(() => {
    blockFor(500);
    setMeasured(true);
  }, []);
  return <Box measured={measured} />;
}

function MeasuredWithLayoutEffect() {
  const [measured, setMeasured] = useState(false);
  useLayoutEffect(() => {
    blockFor(500);
    setMeasured(true);
  }, []);
  return <Box measured={measured} />;
}

function Box({ measured }: { measured: boolean }) {
  return (
    <div
      className={`rounded px-3 py-2 font-bold text-white ${measured ? "bg-green-600" : "bg-red-600"}`}
    >
      {measured ? "計測後の表示" : "計測前の表示（ちらつき）"}
    </div>
  );
}

export function EffectTimingSection() {
  const [kind, setKind] = useState<"effect" | "layout" | null>(null);
  // key を変えて毎回マウントし直し、Effect を初回から実行させる
  const [mountKey, setMountKey] = useState(0);

  const show = (next: "effect" | "layout") => {
    setKind(next);
    setMountKey((prev) => prev + 1);
  };

  return (
    <TopicSection
      source={{ fileName: "EffectTimingSection.tsx", code: sourceCode }}
      title="useEffect と useLayoutEffect：実行されるタイミング"
      description={
        <>
          <p>
            どちらも、マウント直後に 500ms かかる計測をしてから表示を切り替える。useEffect
            の方は、赤い「計測前の表示」が一瞬見えてから緑に変わる。useLayoutEffect
            の方は、待たされたあと最初から緑で表示される。
          </p>
          <p>
            useEffect はブラウザが画面を描いた後に実行され、useLayoutEffect
            は描く前に実行されるため。要素の大きさを測って位置を決めるなど、ちらつきを避けたい処理だけ
            useLayoutEffect を使う。描画を止めるので、それ以外は useEffect でよい。
          </p>
        </>
      }
    >
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => show("effect")}>useEffect で表示</Button>
        <Button onClick={() => show("layout")}>useLayoutEffect で表示</Button>
      </div>
      <div className="mt-3 min-h-10">
        {kind === "effect" && <MeasuredWithEffect key={mountKey} />}
        {kind === "layout" && <MeasuredWithLayoutEffect key={mountKey} />}
      </div>
    </TopicSection>
  );
}
