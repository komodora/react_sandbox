"use client";

import { use } from "react";

type Props = {
  date: Date;
  tags: Set<string>;
  scores: Map<string, number>;
  big: bigint;
  message: Promise<string>;
};

/** サーバーから受け取った props が、ブラウザでどんな値になっているかを表示する */
export function ReceivedProps({ date, tags, scores, big, message }: Props) {
  // Promise も渡せる。サーバーで解決した値を use で読む
  const resolved = use(message);
  const rows = [
    ["date", date instanceof Date, date.toISOString()],
    ["tags", tags instanceof Set, [...tags].join(", ")],
    ["scores", scores instanceof Map, JSON.stringify(Object.fromEntries(scores))],
    ["big", typeof big === "bigint", big.toString()],
    ["message", typeof resolved === "string", resolved],
  ] as const;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-gray-300">
          <th className="py-1">props</th>
          <th className="py-1">型のまま届いたか</th>
          <th className="py-1">値</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ok, value]) => (
          <tr key={name} className="border-b border-gray-200">
            <td className="py-1 font-mono">{name}</td>
            <td className="py-1">{ok ? "はい" : "いいえ"}</td>
            <td className="py-1 font-mono text-xs">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
