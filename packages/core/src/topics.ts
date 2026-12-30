import { patternsOfTags, PLAIN_TOPICS, readableTags, tagSlug } from "./learn-config.js";
import { familyOf } from "./problem-families.js";
import { sqlTopicsOf } from "./sql-topics.js";

/**
 * What a problem is about, in words. An entry of its own for the web (`@parikshaa/core/topics`): the table of SQL's
 * topics is for the page of problems alone, and no other page loads it.
 */
export { sqlTopicOf } from "./sql-topics.js";

/** What ML and web writers shorten: written in capitals in a topic's name. */
const CAPITALS = /\b(?:ab|ai|api|auc|bfs|bleu|bpe|cnn|css|ctc|dom|dqn|elo|em|gan|gmm|gpt|gpu|gru|html|http|iou|iqr|js|jwt|kl|knn|kv|llm|lora|lstm|mae|map|mcmc|mdp|ml|mlp|moe|mse|ndcg|nlp|nms|pca|ppo|rag|rl|rlhf|rnn|roc|rmse|sgd|svd|svm|ui|url|vae)\b/g;
/** A tag of an ML or a web problem as a name: `linear-algebra` is "Linear algebra", `pca` "PCA". */
const topicWords = (tag: string): string => {
  const words = tag.trim().toLowerCase().replace(/[-_\s]+/g, " ").replace(CAPITALS, (w) => w.toUpperCase()).replace(/^typescript/, "TypeScript").replace(/^mongodb/, "MongoDB").replace(/^(next|node)(js)?$/, "$1.js");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * A problem's topics as every page says them, each once: `names` (its patterns, by staff's list) and the plain ones. An
 * SQL problem has topics of its own (sql-topics.ts); one with tags that belong to none of them shows its tags. An ML,
 * a web, an FDE, an LLD or an HLD problem's (told by its slug) are its tags, its chapter's plain topics. Of any other problem, tags also say its
 * stage (`s1`), its types (`64-bit`) and what to watch for, which are no topics.
 */
export function topicsToRead(problem: { readonly slug?: string; readonly tags: readonly string[]; readonly languages?: readonly string[] }, names: readonly string[]): readonly string[] {
  if (problem.slug !== undefined && familyOf(problem.slug) !== "dsa") return [...new Set(readableTags(problem.tags).filter((tag) => !/^(?:m\d{1,2}|ml|web|numpy|(?:fde|lld|hld)(?:-.*)?)$/i.test(tag)).map(topicWords))];
  const named = [...new Set([...names, ...patternsOfTags(problem.tags, PLAIN_TOPICS)])];
  if (problem.languages?.includes("sql") !== true && !problem.tags.includes("sql")) return named;
  const own = sqlTopicsOf(problem.tags);
  if (own.length > 0) return own;
  const said = new Set(named.map(tagSlug));
  return [...new Set([...named, ...readableTags(problem.tags).filter((tag) => !said.has(tagSlug(tag)))])];
}

/** The one topic a list has room for beside a problem's name: the first of those, by the list every site starts with. */
export const topicToRead = (problem: { readonly slug?: string; readonly tags: readonly string[]; readonly languages?: readonly string[] }): string | undefined => topicsToRead(problem, patternsOfTags(problem.tags))[0];
