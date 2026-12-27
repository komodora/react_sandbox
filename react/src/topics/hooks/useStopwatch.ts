import { useEffect, useEffectEvent, useState } from "react";

export function useStopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // elapsedMs は再開したときの起点にだけ使う。Effect の依存に入れると 50ms ごとにタイマーを作り直してしまう
  const readElapsedMs = useEffectEvent(() => elapsedMs);

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const startedAt = performance.now() - readElapsedMs();
    const intervalId = setInterval(() => {
      setElapsedMs(performance.now() - startedAt);
    }, 50);
    return () => clearInterval(intervalId);
  }, [isRunning]);

  return {
    elapsedMs,
    isRunning,
    start: () => setIsRunning(true),
    stop: () => setIsRunning(false),
    reset: () => {
      setIsRunning(false);
      setElapsedMs(0);
    },
  };
}
