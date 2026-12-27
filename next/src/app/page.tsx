import Link from "next/link";

import { topics } from "./topics";

export default function Home() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Next Sandbox</h1>
      <p className="mt-2 text-gray-600">
        Server Components、キャッシュ、ルーティングなど、Next.js でしか試せないネタを置く。
      </p>
      {topics.length === 0 ? (
        <p className="mt-6 text-gray-500">まだネタはない。</p>
      ) : (
        <ul className="mt-6 list-disc space-y-1 pl-6">
          {topics.map((topic) => (
            <li key={topic.href}>
              <Link href={topic.href} className="text-blue-700 underline">
                {topic.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
