import type { Topic } from "../Topic";
import { React19Topic } from "./React19Topic";

export const react19Topic: Topic = {
  slug: "react19",
  title: "React 19 の新機能",
  summary:
    "use、Actions（useActionState、useFormStatus、useOptimistic）、ref を props として渡す書き方など、React 19 で入った機能を確かめる。",
  Component: React19Topic,
};
