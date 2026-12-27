import { Collapsible } from "./Collapsible";
import { TopicFolders } from "./TopicFolders";

/**
 * Client Component の中で Server Component を import することはできない。
 * 代わりに、Server Component の側で両方を組み立て、children として渡す
 */
export function Interleaving() {
  return (
    <Collapsible title="サーバーのフォルダを見る">
      <TopicFolders />
    </Collapsible>
  );
}
