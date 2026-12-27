import { useEffect, useLayoutEffect, useState } from "react";

/** 重い計測処理の代わりに、指定した時間だけメインスレッドを止める */
function blockFor(ms: number) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    // 何もしない
  }
}

export function MeasuredWithEffect() {
  const [measured, setMeasured] = useState(false);
  useEffect(() => {
    blockFor(500);
    setMeasured(true);
  }, []);
  return <Box measured={measured} />;
}

export function MeasuredWithLayoutEffect() {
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
