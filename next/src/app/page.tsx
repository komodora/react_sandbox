import Link from "next/link";

import { topicList } from "./topics";

export default function Home() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Next Sandbox</h1>
      <p className="mt-2 text-gray-600">
        Server Components、キャッシュ、ルーティングなど、Next.js でしか試せないネタを置く。
      </p>
      {topicList.length === 0 ? (
        <p className="mt-6 text-gray-500">まだネタはない。</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {topicList.map((topic) => (
            <li key={topic.href}>
              <Link href={topic.href} className="font-bold text-blue-700 hover:underline">
                {topic.title}
              </Link>
              <p className="text-sm text-gray-600">{topic.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
