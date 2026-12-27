import { ReceivedProps } from "./ReceivedProps";

/** Server Component から Client Component へ、JSON にできない値を渡してみる */
export function PassingProps() {
  return (
    <ReceivedProps
      date={new Date("2026-01-01T00:00:00Z")}
      tags={new Set(["react", "next"])}
      scores={new Map([["math", 80]])}
      big={BigInt("12345678901234567890")}
      message={Promise.resolve("サーバーで解決した Promise")}
      // 関数は渡せない。渡すとエラーになる（Server Actions だけは例外）
      // onClick={() => {}}
    />
  );
}
