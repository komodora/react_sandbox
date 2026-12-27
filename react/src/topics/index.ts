import { hooksTopic } from "./hooks";
import { rerenderTopic } from "./rerender";
import type { Topic } from "./Topic";

/** サイドバーと一覧に並べる順番 */
export const topics: Topic[] = [hooksTopic, rerenderTopic];
