import { Activity, useCallback, useEffect, useState } from "react";

type Tab = "edit" | "preview";

function Editor({ onLog }: { onLog: (message: string) => void }) {
  const [text, setText] = useState("");
  useEffect(() => {
    onLog("Editor の Effect を開始");
    return () => onLog("Editor の Effect を後片付け");
  }, [onLog]);
  return (
    <textarea
      className="h-20 w-full rounded border border-gray-300 p-2"
      placeholder="何か書いてからタブを切り替える"
      value={text}
      onChange={(event) => setText(event.target.value)}
    />
  );
}

function Preview() {
  return <p className="h-20 text-sm text-gray-600">プレビュー（書いた内容はここでは使わない）</p>;
}

export function TabbedEditor({ usesActivity }: { usesActivity: boolean }) {
  const [tab, setTab] = useState<Tab>("edit");
  const [logs, setLogs] = useState<string[]>([]);
  // Editor の Effect の依存に入るので、描画のたびに作り直さないようにする
  const onLog = useCallback((message: string) => {
    setLogs((prev) => [message, ...prev].slice(0, 4));
  }, []);

  return (
    <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
      <p className="font-bold">{usesActivity ? "Activity で隠す" : "条件付きで描画する"}</p>
      <div className="flex gap-1">
        {(["edit", "preview"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded px-2 py-1 text-sm ${tab === key ? "bg-blue-600 text-white" : "bg-gray-100"}`}
          >
            {key === "edit" ? "編集" : "プレビュー"}
          </button>
        ))}
      </div>
      {usesActivity ? (
        <>
          <Activity mode={tab === "edit" ? "visible" : "hidden"}>
            <Editor onLog={onLog} />
          </Activity>
          <Activity mode={tab === "preview" ? "visible" : "hidden"}>
            <Preview />
          </Activity>
        </>
      ) : tab === "edit" ? (
        <Editor onLog={onLog} />
      ) : (
        <Preview />
      )}
      <ol className="font-mono text-xs text-gray-500">
        {logs.map((log, index) => (
          // ログは先頭に足すだけで並べ替えないので、インデックスを key にしても表示はずれない
          // biome-ignore lint/suspicious/noArrayIndexKey: 上のコメントのとおり
          <li key={index}>{log}</li>
        ))}
      </ol>
    </div>
  );
}
