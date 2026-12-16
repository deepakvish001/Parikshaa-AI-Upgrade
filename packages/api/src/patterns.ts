import { DEFAULT_PATTERNS } from "@parikshaa/core";

/**
 * Patterns (Prep blueprint F14, S5): what a problem is really about, from
 * the free-form tags authors give it. "prefix sums", "Prefix-Sum" and
 * "difference array" are one idea to a learner preparing for a company;
 * so are "heaps" and "priority queue". A tag matching no pattern is left
 * out; a problem may have several patterns.
 */

/** The default list (Learn's settings `patterns`, @parikshaa/core learn-config.ts, owns it since TP1). */
export const PATTERNS: readonly { readonly name: string; readonly words: readonly string[] }[] = DEFAULT_PATTERNS;

const slug = (tag: string) =>
  tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The patterns a problem's tags name, in the order of `PATTERNS`. */
export function patternsOf(tags: readonly string[]): readonly string[] {
  const slugs = tags.map(slug);
  return PATTERNS.filter((p) => p.words.some((w) => slugs.includes(w))).map((p) => p.name);
}

/**
 * Across some problems: each pattern, how many of the problems it covers,
 * and how many of those the learner has solved; most common first.
 */
export function patternCounts(problems: readonly { readonly id: string; readonly tags: readonly string[] }[], solved: ReadonlySet<string>) {
  const counts = new Map<string, { problems: number; solved: number }>();
  for (const p of problems) {
    for (const name of patternsOf(p.tags)) {
      const c = counts.get(name) ?? { problems: 0, solved: 0 };
      c.problems += 1;
      if (solved.has(p.id)) c.solved += 1;
      counts.set(name, c);
    }
  }
  const order = new Map(PATTERNS.map((p, i) => [p.name, i]));
  return [...counts.entries()]
    .sort((a, b) => b[1].problems - a[1].problems || order.get(a[0])! - order.get(b[0])!)
    .map(([pattern, c]) => ({ pattern, ...c }));
}
