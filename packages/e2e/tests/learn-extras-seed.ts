import { expect } from "@playwright/test";
import { EMPTY_PROBLEM_EXTRAS, type ProblemExtras, type ProblemExtrasText, type ProblemLevel } from "@parikshaa/core";
import { connect } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";

/**
 * A problem's extras for e2e (TP1 lane L4a; migration 0100): what publishing a v1.2 item projects onto its live row,
 * written straight to a problem a spec has made through the API (the console's form for them is lane L7's): its level,
 * every hint rung, approaches, similar problems, the predict question, doubts, follow-ups, facts and a video, and their
 * Hinglish in its overlay. English and Hinglish only, no Devanagari. The page serves them through the editorial's lock
 * (practice.ts `publicExtras`), as it would a published item's.
 */

/** A problem's extras in English, for a problem that adds a list of integers (similar: the slugs given). */
export function extrasFixture(similar: readonly string[] = []): ProblemExtras {
  return {
    ...EMPTY_PROBLEM_EXTRAS,
    hints: ["Look at each value once.", "Keep a running total as you go.", "Add each value to the total, then print it."],
    approaches: [
      { name: "Brute force", time: "O(n)", space: "O(1)", summary: "Add the values one by one in a loop." },
      { name: "Optimal", time: "O(n)", space: "O(1)", summary: "The same single pass; nothing better is possible." },
    ],
    related: [...similar],
    topics: ["arrays"],
    patterns: ["Prefix sums"],
    predict: { input: "2\n4 5", options: ["9", "20", "45", "4"], answer: 0, why: "It adds the two values: 4 + 5 = 9." },
    doubts: [{ q: "Can the total overflow an int?", a: "No: at most 10^5 values of 1000 each is 10^8, which fits." }],
    followUps: [
      { q: "What if the list arrives as a stream?", a: "Keep the running total: nothing else needs storing." },
      { q: "And with many range queries?", a: null },
    ],
    facts: ["A running total is a prefix sum's last step."],
    video: { url: "https://www.youtube-nocookie.com/embed/e2e-total" },
  };
}

/** The same extras' text in Hinglish, as a translation's overlay keeps it (text only: never an answer, a slug or a link). */
export const EXTRAS_HINGLISH: ProblemExtrasText = {
  hints: ["Har value ek baar dekho.", "Chalte chalte total rakho.", "Har value total me jodo, phir chhapo."],
  approaches: [{ summary: "Loop me values ek ek karke jodo." }, { summary: "Wahi ek pass; isse behtar kuch nahi." }],
  predict: { input: "2\n4 5", options: ["9", "20", "45", "4"], why: "Ye dono values jodta hai: 4 + 5 = 9." },
  doubts: [{ q: "Kya total int se bahar ja sakta hai?", a: "Nahi: 10^5 values, har ek 1000 tak, to 10^8, jo fit hota hai." }],
  followUps: [{ q: "Agar list ek stream me aaye to?", a: "Chalta total rakho: aur kuch store nahi karna." }, { q: "Aur bahut saari range queries ho to?" }],
  facts: ["Chalta total prefix sum ka aakhri step hai."],
};

/**
 * Writes a problem's level and extras (and, with `hinglish`, their text in its Hinglish overlay, which must exist
 * already: a problem made with a translation) as publishing would, by the problem's slug on the organisation. Moves
 * its `updated_at`, as a publish does, so the API's kept lists are read again.
 */
export async function seedProblemExtras(org: string, slug: string, extras: ProblemExtras, options: { readonly level?: ProblemLevel | null; readonly hinglish?: ProblemExtrasText } = {}): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const rows = await sql.query(
      `UPDATE practice_problems
          SET level = $3, extras = $4::jsonb,
              translations = CASE WHEN $5::jsonb IS NULL OR NOT (translations ? 'hi-Latn') THEN translations
                                  ELSE jsonb_set(translations, '{hi-Latn,extras}', $5::jsonb) END,
              updated_at = now()
        WHERE org_id = $1 AND slug = $2 RETURNING slug`,
      [org, slug, options.level ?? null, JSON.stringify(extras), options.hinglish === undefined ? null : JSON.stringify(options.hinglish)],
    );
    expect(rows, `practice_problems ${slug}`).toHaveLength(1);
  } finally {
    await sql.end();
  }
}
