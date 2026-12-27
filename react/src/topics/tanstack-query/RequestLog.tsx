import { useRequestLog } from "./fakeServer";

/** 疑似サーバーに届いたリクエストを新しい順に出す */
export function RequestLog() {
  const log = useRequestLog();
  return (
    <div className="mt-3 rounded bg-gray-800 p-2 font-mono text-xs text-green-300">
      <p className="text-gray-400">サーバーに届いたリクエスト（このネタ全体、新しい順）</p>
      {log.length === 0 ? (
        <p className="text-gray-500">まだない</p>
      ) : (
        <ol>
          {log.map((entry) => (
            <li key={entry.id}>{entry.text}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
