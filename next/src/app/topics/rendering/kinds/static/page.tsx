import { BuiltAt } from "../../renderTimes";

// リクエストごとに変わるものがないので、ページ全体をビルド時に作る（○ Static）
export default function Page() {
  return <BuiltAt />;
}
