import { useState } from "react";

import { Button } from "../../components/Button";

export function SnapshotCounter() {
  const [count, setCount] = useState(0);

  const addThreeWithValue = () => {
    // 3 回とも同じ描画の count を見ているので、0 + 1 を 3 回セットするだけになる
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThreeWithUpdater = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <p className="text-lg">count: {count}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={addThreeWithValue}>setCount(count + 1) × 3</Button>
        <Button onClick={addThreeWithUpdater}>setCount(prev =&gt; prev + 1) × 3</Button>
        <Button variant="secondary" onClick={() => setCount(0)}>
          リセット
        </Button>
      </div>
    </>
  );
}
