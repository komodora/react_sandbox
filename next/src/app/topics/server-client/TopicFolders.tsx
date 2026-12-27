import { readdirSync } from "node:fs";
import { join } from "node:path";

/** Server Component。サーバーのファイルを読んで、ネタのフォルダの一覧を出す */
export function TopicFolders() {
  const folders = readdirSync(join(process.cwd(), "src", "app", "topics"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  return (
    <ul className="list-disc pl-6 font-mono text-xs">
      {folders.map((folder) => (
        <li key={folder}>{folder}</li>
      ))}
    </ul>
  );
}
