import { BuiltAt, RequestedAt } from "../../renderTimes";

// Suspense で囲まずにリクエストを待つと、前もって作れる部分がなくなる（ƒ Dynamic）
// Cache Components では警告になるので、待たせてよいことを instant = false で明示する
export const instant = false;

export default function Page() {
  return (
    <>
      <RequestedAt />
      <BuiltAt />
    </>
  );
}
