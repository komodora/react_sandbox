/** Server Component。サーバーでだけ動くので、Node.js の情報を読める。このコードはブラウザに送られない */
export function ServerInfo() {
  return (
    <div className="rounded border border-gray-200 bg-white p-3 text-sm">
      <p className="font-bold">Server Component</p>
      <p>
        Node.js {process.version}（{process.platform}）で描画した
      </p>
    </div>
  );
}
