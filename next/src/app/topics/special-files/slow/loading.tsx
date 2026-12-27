/** ページの読み込みを待つ間に出す。ビルド時に静的に作られ、移動した直後に表示される */
export default function Loading() {
  return (
    <div className="space-y-3">
      <div className="h-5 w-40 animate-pulse rounded bg-gray-200" />
      <p className="text-gray-500">loading.tsx を表示中…</p>
    </div>
  );
}
