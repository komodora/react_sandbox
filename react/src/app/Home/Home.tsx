import { Link } from "react-router";

import { topics } from "../../topics";

export function Home() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">React Sandbox</h1>
      <p className="mt-2 text-gray-600">
        Next.js がなくても試せる React の機能とライブラリを、ネタごとに動かして確かめる。
      </p>
      {topics.length === 0 ? (
        <p className="mt-6 text-gray-500">まだネタはない。</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {topics.map((topic) => (
            <li key={topic.slug}>
              <Link to={`/topics/${topic.slug}`} className="font-bold text-blue-700 underline">
                {topic.title}
              </Link>
              <p className="mt-1 text-sm text-gray-600">{topic.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
