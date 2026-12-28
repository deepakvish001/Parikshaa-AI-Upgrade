import { patternsOfTags, PLAIN_TOPICS, readableTags, tagSlug } from "./learn-config.js";
import { sqlTopicsOf } from "./sql-topics.js";

/**
 * What a problem is about, in words. An entry of its own for the web (`@parikshaa/core/topics`): the table of SQL's
 * topics is for the page of problems alone, and no other page loads it.
 */
export { sqlTopicOf } from "./sql-topics.js";

/**
 * A problem's topics as every page says them, each once: `names` (its patterns, by staff's list) and the plain ones. An
 * SQL problem has topics of its own (sql-topics.ts); one with tags that belong to none of them shows its tags. Of any
 * other problem, tags also say its stage (`s1`), its types (`64-bit`) and what to watch for, which are no topics.
 */
export function topicsToRead(problem: { readonly tags: readonly string[]; readonly languages?: readonly string[] }, names: readonly string[]): readonly string[] {
  const named = [...new Set([...names, ...patternsOfTags(problem.tags, PLAIN_TOPICS)])];
  if (problem.languages?.includes("sql") !== true && !problem.tags.includes("sql")) return named;
  const own = sqlTopicsOf(problem.tags);
  if (own.length > 0) return own;
  const said = new Set(named.map(tagSlug));
  return [...new Set([...named, ...readableTags(problem.tags).filter((tag) => !said.has(tagSlug(tag)))])];
}

/** The one topic a list has room for beside a problem's name: the first of those, by the list every site starts with. */
export const topicToRead = (problem: { readonly tags: readonly string[]; readonly languages?: readonly string[] }): string | undefined => topicsToRead(problem, patternsOfTags(problem.tags))[0];
