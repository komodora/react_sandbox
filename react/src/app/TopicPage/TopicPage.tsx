import type { Topic } from "../../topics/Topic";

export function TopicPage({ topic }: { topic: Topic }) {
  return (
    <article className="max-w-3xl wide:max-w-384">
      <h1 className="text-2xl font-bold">{topic.title}</h1>
      <p className="mt-2 text-gray-600">{topic.summary}</p>
      <div className="mt-8 space-y-10">
        <topic.Component />
      </div>
    </article>
  );
}
