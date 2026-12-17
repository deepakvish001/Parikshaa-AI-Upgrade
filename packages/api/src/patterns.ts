import { DEFAULT_PATTERNS, patternsOfTags, type PatternSetting } from "@parikshaa/core";

/**
 * Patterns (Prep blueprint F14, S5): what a problem is really about, from
 * the free-form tags authors give it. "prefix sums", "Prefix-Sum" and
 * "difference array" are one idea to a learner preparing for a company;
 * so are "heaps" and "priority queue". A tag matching no pattern is left
 * out; a problem may have several patterns.
 *
 * Since TP1 staff own the list (Learn settings `patterns`, @parikshaa/core learn-config.ts): a caller holding the
 * site's setting passes it; the default list is what a site that never changed it has. An author who named a
 * problem's patterns (the content format's `tags.patterns`, projected to `extras.patterns` by migration 0100) is
 * believed over the tag words.
 */

/** The default list (Learn's settings `patterns`, @parikshaa/core learn-config.ts, owns it since TP1). */
export const PATTERNS: readonly PatternSetting[] = DEFAULT_PATTERNS;

/**
 * The patterns a problem has, in the order of `patterns`: those its author named (`authored`, when there are any),
 * else those its tags' words name. An authored name the list does not have is kept, after the list's own.
 */
export function patternsOf(tags: readonly string[], patterns: readonly PatternSetting[] = PATTERNS, authored: readonly string[] = []): readonly string[] {
  const named = authored.map((a) => a.trim()).filter((a) => a.length > 0);
  if (named.length === 0) return patternsOfTags(tags, patterns);
  const lower = new Set(named.map((a) => a.toLowerCase()));
  const known = patterns.filter((p) => lower.has(p.name.toLowerCase())).map((p) => p.name);
  const knownLower = new Set(known.map((k) => k.toLowerCase()));
  const extra: string[] = [];
  for (const a of named) if (!knownLower.has(a.toLowerCase()) && !extra.some((e) => e.toLowerCase() === a.toLowerCase())) extra.push(a);
  return [...known, ...extra];
}

/**
 * Across some problems: each pattern, how many of the problems it covers,
 * and how many of those the learner has solved; most common first.
 */
export function patternCounts(
  problems: readonly { readonly id: string; readonly tags: readonly string[] }[],
  solved: ReadonlySet<string>,
  patterns: readonly PatternSetting[] = PATTERNS,
) {
  const counts = new Map<string, { problems: number; solved: number }>();
  for (const p of problems) {
    for (const name of patternsOf(p.tags, patterns)) {
      const c = counts.get(name) ?? { problems: 0, solved: 0 };
      c.problems += 1;
      if (solved.has(p.id)) c.solved += 1;
      counts.set(name, c);
    }
  }
  const order = new Map(patterns.map((p, i) => [p.name, i]));
  return [...counts.entries()]
    .sort((a, b) => b[1].problems - a[1].problems || order.get(a[0])! - order.get(b[0])!)
    .map(([pattern, c]) => ({ pattern, ...c }));
}
