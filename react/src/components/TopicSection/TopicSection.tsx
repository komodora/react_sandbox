import type { ReactNode } from "react";

type Props = {
  title: string;
  /** 何を確かめるデモか、どこを見ればよいか */
  description: ReactNode;
  children: ReactNode;
};

/** 勉強ネタの 1 節。説明文の下に、動かして確かめるデモを枠で囲んで置く */
export function TopicSection({ title, description, children }: Props) {
  return (
    <section>
      <h2 className="border-b border-gray-200 pb-1 text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700">{description}</div>
      <div className="mt-4 rounded-lg border border-gray-300 bg-gray-50 p-4">{children}</div>
    </section>
  );
}
