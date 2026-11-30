import { dsaItem, lessonItem, MANIFEST } from "./content-fixtures.js";

/**
 * CONTENT-FORMAT v1.1 fixtures (plan P02b; docs/learn/launch/F1-bilingual.md
 * §3.2): items with `translations["hi-Latn"]`, a `course: dsa` lesson, and a
 * manifest with `languages`, `text_language` and `tracks[].translations`.
 * The Hinglish is made from the English by swapping words, so every number,
 * marker and code block stays where it was, as the mirror rules want.
 */

const WORDS: readonly [RegExp, string][] = [
  [/\bA learner\b/g, "Ek learner"],
  [/\bThe reviewer\b/g, "Reviewer"],
  [/\blooks at\b/g, "dekhta hai"],
  [/\bcounts\b/g, "ginta hai"],
  [/\bcompares\b/g, "milata hai"],
  [/\bbefore moving on\b/g, "aage badhne se pehle"],
  [/\bwith a pencil\b/g, "pencil se"],
  [/\band notes why\b/g, "aur kyun likhta hai"],
  [/\bin one pass\b/g, "ek hi pass me"],
  [/\bthe running total\b/g, "chalta total"],
  [/\beach number once\b/g, "har number ek baar"],
  [/\bthe\b/g, "ye"],
  [/\band\b/g, "aur"],
  [/\bis\b/g, "hai"],
];

/** English to a stand-in Hinglish: the same numbers, markers and code, other words. */
export const hinglish = (en: string): string => WORDS.reduce((s, [from, to]) => s.replace(from, to), en);

const EDITORIAL_HEADINGS: readonly [string, string][] = [
  ["## Problem", "## Samasya"],
  ["## Understand The Problem", "## Samasya samjho"],
  ["## Coming Up With The Solution", "## Hal tak pahuncho"],
  ["## Writing The Solution", "## Code likho"],
  ["## Testing / Reflection", "## Jaancho aur seekho"],
];

const hinglishEditorial = (en: string): string =>
  EDITORIAL_HEADINGS.reduce((s, [from, to]) => s.replace(from, to), hinglish(en))
    .replace("Why this example?", "Kyun ye example?")
    .replace("The time complexity is", "Samay (time complexity)");

/** A DSA problem in English with its Hinglish, every text key mirrored. */
export function bilingualDsa(over: Record<string, unknown> = {}) {
  const item = dsaItem();
  return {
    ...item,
    translations: {
      "hi-Latn": {
        title: "List ka total",
        statement: hinglish(item.statement),
        input_format: "Pehli line me n. Doosri me n integers.",
        output_format: "Ek integer: total.",
        constraints: item.constraints,
        statement_rules: { output_when_empty: "Hamesha kam se kam ek value hoti hai." },
        hints: ["List par ek baar chalo.", "Chalte chalte total rakho.", "Har value total me jodo, phir chhapo."],
        approaches: [
          { name: "brute", summary: "Loop me values ek ek karke jodo." },
          { name: "optimal", summary: "Wahi ek pass; isse behtar kuch nahi." },
        ],
        editorial: hinglishEditorial(item.editorial),
        test_plan: [{ group: "samples", tests: [{ explanation: "1 + 2 + 3 = 6." }, { explanation: "Dono ek doosre ko kaat dete hain." }] }],
        visuals: [{ id: "walk", alt: "1 2 3 ki har value ke baad chalta total.", data: { frames: [{ note: "1 jodo" }, { note: "2 jodo" }] } }],
      },
    },
    ...over,
  };
}

/** A lesson of the DSA + CP course (`course: dsa`) in English with its Hinglish. */
export function bilingualLesson(over: Record<string, unknown> = {}) {
  const item = lessonItem({ course: "dsa", placement: [{ track: "dsa-cp", module: "How to learn", position: 0 }] });
  return {
    ...item,
    translations: {
      "hi-Latn": {
        title: "Process kya hai",
        outcomes: ["Ek line me batao process kya hai.", "Program aur process me farak batao."],
        sections: item.sections.map((s) => ({
          heading: hinglish(s.heading),
          body: hinglish(s.body),
          ...(s.qa === undefined ? {} : { qa: s.qa.map((x) => ({ q: hinglish(x.q), a: hinglish(x.a) })) }),
        })),
        quiz: item.quiz.map((q) => ({ stem: hinglish(q.stem), options: q.options.map(hinglish), explanation: hinglish(q.explanation) })),
        hands_on: [{ id: "add-two", title: "Do numbers jodo", task: "Ek line par do integers padho aur unka jod chhapo." }],
        revision_card: { front: "Program ya process?", back: "Program file hai; process uska ek run hai." },
      },
    },
    ...over,
  };
}

/** The dsa-cp track as a stage bundle declares it: its own modules, their Hinglish titles the curriculum's. */
export const DSA_CP_TRACK = {
  slug: "dsa-cp",
  title: "DSA + competitive programming",
  description: "From your first program to contest problems, in C++ and Java.",
  modules: ["How to learn", "First program and first mistakes"],
  free_modules: 2,
  translations: { "hi-Latn": { title: "DSA + competitive programming", description: "Pehle program se contest ke sawaalon tak, C++ aur Java me.", modules: ["Seekhna kaise hai", "Pehla program aur pehli galtiyan"] } },
};

/** A v1.1 manifest: both languages for every item, and the track's Hinglish. */
export const MANIFEST_V11 = {
  ...MANIFEST,
  bundle_id: "content-tests-v11",
  languages: ["en", "hi-Latn"],
  text_language: "en",
  tracks: [...MANIFEST.tracks, DSA_CP_TRACK],
};
