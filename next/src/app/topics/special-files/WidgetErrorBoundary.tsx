"use client";

import { catchError, type ErrorInfo } from "next/error";

function Fallback({ name }: { name: string }, { error, reset }: ErrorInfo) {
  return (
    <div className="flex items-center gap-2 rounded border border-red-300 bg-red-50 p-2 text-sm">
      <span className="text-red-700">
        {name}でエラー: {error instanceof Error ? error.message : String(error)}
      </span>
      <button type="button" className="rounded bg-white px-2 py-0.5" onClick={() => reset()}>
        元に戻す
      </button>
    </div>
  );
}

/** catchError は、error.tsx と同じ仕組みの境界を、ファイルを作らずに部品として作る */
export const WidgetErrorBoundary = catchError(Fallback);
