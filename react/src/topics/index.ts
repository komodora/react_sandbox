import { concurrentTopic } from "./concurrent";
import { hooksTopic } from "./hooks";
import { react19Topic } from "./react19";
import { rerenderTopic } from "./rerender";
import type { Topic } from "./Topic";

/** サイドバーと一覧に並べる順番 */
export const topics: Topic[] = [hooksTopic, rerenderTopic, react19Topic, concurrentTopic];
