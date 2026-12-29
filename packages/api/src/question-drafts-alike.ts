/**
 * How alike two questions are in wording (docs/HIRE-V2.md §7, §10 F16; H6): a
 * draft that says what the bank or the Parikshaa Library says already is
 * dropped before anyone reads it.
 *
 * Numbers all count as the same number, so the same sum with other figures is
 * the same question. It compares words, not meaning: one problem told as two
 * different stories passes, and is for the person who reads the draft.
 */

/** At or above this, two questions are the same one. Set by comparing every pair in the built-in Library (question-drafts-alike.test.ts). */
export const TOO_ALIKE = 0.72;
/** Below this many words left, only the very same wording counts. */
const SHORT = 4;

const COMMON = new Set(
  "a an the of to in on at by for from with and or as is are was were be been it its this that these those which what who whom whose how many much when where will would can could should does do did has have had following given find if then than there their they he she his her i you your we our not".split(" "),
);

export interface Wording {
  readonly words: string;
  readonly parts: ReadonlySet<string>;
  readonly length: number;
}

export function wordingOf(text: string): Wording {
  const all = (text.normalize("NFKC").toLowerCase().match(/\p{N}+(?:[.,]\p{N}+)*|[\p{L}\p{M}_]+|[+#*/%<>=!&|^-]+/gu) ?? []).map((w) => (/^\p{N}/u.test(w) ? "0" : w));
  const kept = all.filter((w) => !COMMON.has(w));
  const parts = new Set(kept);
  for (let i = 1; i < kept.length; i++) parts.add(`${kept[i - 1]} ${kept[i]}`);
  return { words: all.join(" "), parts, length: kept.length };
}

/** From 0 (nothing in common) to 1 (the same words in the same order). */
export function likeness(a: Wording, b: Wording): number {
  if (a.words === b.words) return a.words === "" ? 0 : 1;
  if (Math.min(a.length, b.length) < SHORT) return 0;
  let shared = 0;
  const [small, large] = a.parts.size <= b.parts.size ? [a.parts, b.parts] : [b.parts, a.parts];
  for (const p of small) if (large.has(p)) shared++;
  return (2 * shared) / (a.parts.size + b.parts.size);
}

/** Whether `one` says what one of `others` says. */
export const tooAlike = (one: Wording, others: readonly Wording[]): boolean => others.some((o) => likeness(one, o) >= TOO_ALIKE);
