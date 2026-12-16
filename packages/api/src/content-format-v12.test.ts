import { describe, expect, it } from "vitest";
import { contentHash, schemaProblems } from "./content-bundle.js";
import { dsaItem, lessonItem, sqlItem } from "./testing/content-fixtures.js";

/**
 * CONTENT-FORMAT v1.2 (TP1 S0b, 16 Dec 2026): a problem's optional extras (`check`, `doubts`, `follow_ups`, `facts`,
 * `video_url`) and their words in the other language; a lesson translation's own video. Gate 1 (the schema) only: the
 * gates for their meaning and the projection onto practice_problems.extras (0100) are lane L4a's.
 */

const EXTRAS = {
  check: { stem: "What does it print for `nums = [2, 7]`, `target = 9`?", options: ["0 1", "1 0", "-1", "2 7"], correct: 0, explanation: "2 + 7 = 9 at positions 0 and 1." },
  doubts: [{ q: "Can the same element be used twice?", a: "No: two different positions." }],
  follow_ups: [{ q: "What if the array is sorted?", a: "Two pointers, constant space." }, { q: "And with many queries?" }],
  facts: ["This idea, a map from value to position, is behind many lookups."],
  video_url: "https://www.youtube-nocookie.com/embed/abc",
};

const HG = {
  check: { stem: "`nums = [2, 7]`, `target = 9` ke liye kya print hoga?", options: ["0 1", "1 0", "-1", "2 7"], explanation: "2 + 7 = 9, position 0 aur 1 par." },
  doubts: [{ q: "Kya ek hi element do baar le sakte hain?", a: "Nahi: do alag positions." }],
  follow_ups: [{ q: "Agar array sorted ho to?" }],
  facts: ["Value se position ka map: bahut saare lookups isi par chalte hain."],
  video_url: "https://player.vimeo.com/video/1",
};

describe("content format v1.2: a problem's extras", () => {
  it("takes the five extras on a DSA and an SQL problem, and their words in Hinglish", () => {
    expect(schemaProblems("dsa-problem", dsaItem(EXTRAS))).toEqual([]);
    expect(schemaProblems("sql-problem", sqlItem(EXTRAS))).toEqual([]);
    expect(schemaProblems("dsa-problem", dsaItem({ ...EXTRAS, translations: { "hi-Latn": { title: "Do number ka jod", ...HG } } }))).toEqual([]);
    expect(schemaProblems("lesson", lessonItem({ translations: { "hi-Latn": { title: "Arrays ki pehchaan", video_url: "https://www.youtube-nocookie.com/embed/hg" } } }))).toEqual([]);
  });

  it("holds the predict question to four options and a key from 0 to 3, a video to https, and each list to its size", () => {
    const problems = (extra: Record<string, unknown>) => schemaProblems("dsa-problem", dsaItem(extra)).join("\n");
    for (const [extra, said] of [
      [{ check: { ...EXTRAS.check, options: ["a", "b", "c"] } }, "check.options"],
      [{ check: { ...EXTRAS.check, options: ["a", "b", "c", "d", "e"] } }, "check.options"],
      [{ check: { ...EXTRAS.check, correct: 4 } }, "check.correct"],
      [{ check: { ...EXTRAS.check, options: ["a", "a", "b", "c"] } }, "check.options"],
      [{ video_url: "http://example.com/v" }, "video_url"],
      [{ doubts: [{ q: "Why is it so?" }] }, "doubts[0]"],
      [{ facts: Array.from({ length: 11 }, () => "A true fact about it.") }, "facts"],
      [{ follow_ups: [{ q: "Next one?", a: "Yes.", extra: true }] }, "follow_ups[0]"],
    ] as const)
      expect(problems(extra), JSON.stringify(extra).slice(0, 60)).toContain(said);
  });

  it("leaves a v1.1 item and its hash as they were", () => {
    const item = dsaItem();
    expect(schemaProblems("dsa-problem", item)).toEqual([]);
    expect(contentHash(dsaItem())).toBe(contentHash(item));
    expect(contentHash(dsaItem(EXTRAS))).not.toBe(contentHash(item));
  });
});
