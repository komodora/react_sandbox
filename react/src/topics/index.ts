import { concurrentTopic } from "./concurrent";
import { designTopic } from "./design";
import { formTopic } from "./form";
import { hooksTopic } from "./hooks";
import { miscTopic } from "./misc";
import { react19Topic } from "./react19";
import { rerenderTopic } from "./rerender";
import { stateTopic } from "./state";
import type { Topic } from "./Topic";
import { tanstackQueryTopic } from "./tanstack-query";

/** サイドバーと一覧に並べる順番 */
export const topics: Topic[] = [
  hooksTopic,
  rerenderTopic,
  react19Topic,
  concurrentTopic,
  stateTopic,
  designTopic,
  formTopic,
  miscTopic,
  tanstackQueryTopic,
];
