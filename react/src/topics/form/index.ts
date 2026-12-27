import type { Topic } from "../Topic";
import { FormTopic } from "./FormTopic";

export const formTopic: Topic = {
  slug: "form",
  title: "フォーム",
  summary:
    "React Hook Form と Zod で、スキーマによる検証、入力のたびに再描画しない仕組み、行を増減できるフォームを確かめる。",
  Component: FormTopic,
};
