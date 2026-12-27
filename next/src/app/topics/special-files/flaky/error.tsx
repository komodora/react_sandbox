"use client";

// エラーを受け止める境界は、ブラウザで動く必要があるので Client Component にする
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="space-y-2 rounded border border-red-300 bg-red-50 p-3">
      <p className="text-sm text-red-700">
        error.tsx を表示中: {error instanceof Error ? error.message : String(error)}
      </p>
      {/* retry はサーバーでもう一度描画し直す。成功すれば元のページに戻る */}
      <button
        type="button"
        className="rounded bg-red-600 px-3 py-1 text-sm text-white"
        onClick={() => retry()}
      >
        もう一度試す
      </button>
    </div>
  );
}
