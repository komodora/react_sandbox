import type { Topic } from "../Topic";
import { MiscTopic } from "./MiscTopic";

export const miscTopic: Topic = {
  slug: "misc",
  title: "その他",
  summary:
    "Error Boundary、Portal、Activity と、Vitest と Testing Library を使ったテストを確かめる。",
  Component: MiscTopic,
};
