import type { Topic } from "@/app/topics";

/** ネタのページの先頭に、題名と概要を出す */
export function TopicHeader({ topic }: { topic: Topic }) {
  return (
    <header className="mb-8 max-w-3xl">
      <h1 className="text-2xl font-bold">{topic.title}</h1>
      <p className="mt-2 text-gray-600">{topic.summary}</p>
    </header>
  );
}
