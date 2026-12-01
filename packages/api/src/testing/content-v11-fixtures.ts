import { dsaItem, lessonItem, MANIFEST, mcqItem } from "./content-fixtures.js";

/**
 * CONTENT-FORMAT v1.1 fixtures (plan P02b; docs/learn/launch/F1-bilingual.md
 * §3.2, F3-media.md §3.2, plan D20): items with `translations["hi-Latn"]`, a
 * `course: dsa` lesson, a bilingual MCQ with a glossary, an MCQ whose options
 * are pictures (bundle files or library pictures), and manifests with
 * `languages`, `text_language`, `tracks[].translations`, stages and
 * checkpoints. The Hinglish is made from the English by swapping words, so
 * every number, marker and code block stays where it was, as the mirror rules
 * want.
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

/** The quant MCQ (variants, a solver) in English with its Hinglish, and a glossary in both. */
export function bilingualMcq(over: Record<string, unknown> = {}) {
  const item = mcqItem({ glossary: [{ term: "pile", meaning: "Things heaped one on top of another." }] });
  return {
    ...item,
    translations: {
      "hi-Latn": {
        title: "Aam ke do dher",
        stem: "Ek thele par ek dher me {{a}} aam hain aur doosre me {{b}}. Kul kitne aam hain?",
        options: ["{{s}}", "{{s1}}", "{{s2}}", "{{s3}}"],
        explanation: "### Samjho\n\nDo dher, ek total.\n\n### Plan\n\nDono dher jodo.\n\n### Hal\n\n{{a}} + {{b}} = {{s}}.\n\n### Jaancho\n\n{{s1}} aur {{s2}} ek ek se alag hain; {{s3}} guna karta hai.",
        distractors: [
          { option: 1, mistake: "ek aam do baar ginta hai" },
          { option: 2, mistake: "ek aam chhod deta hai" },
          { option: 3, mistake: "dheron ko guna karta hai" },
        ],
        glossary: [{ term: "pile", meaning: "Cheezon ka dher, ek ke upar ek." }],
      },
    },
    ...over,
  };
}

/** A library picture's reference: 64 hex characters (console: Content, Media, Copy reference). */
export const LIBRARY_PICTURE = (n: number) => n.toString(16).padStart(2, "0").repeat(32);

const FIGURES = [
  ["series", "Four squares in a row. 1: dot top left. 2: dot top right. 3: dot bottom right. 4: dashed, with a question mark."],
  ["opt-a", "Option A: a square with the dot in the top left corner."],
  ["opt-b", "Option B: a square with the dot in the top right corner."],
  ["opt-c", "Option C: a square with the dot in the bottom left corner."],
  ["opt-d", "Option D: a square with the dot in the centre."],
] as const;

const FIGURES_HI: Record<string, string> = {
  series: "Ek line me chaar square. 1: dot upar baayein. 2: dot upar daayein. 3: dot neeche daayein. 4: dashed, sawaal ke nishaan ke saath.",
  "opt-a": "Option A: square jisme dot upar baayein kone me hai.",
  "opt-b": "Option B: square jisme dot upar daayein kone me hai.",
  "opt-c": "Option C: square jisme dot neeche baayein kone me hai.",
  "opt-d": "Option D: square jisme dot beech me hai.",
};

/** The files a picture MCQ's bundle carries, by their path next to the item's JSON (F3 §3.2's layout). */
export const FIGURE_FILES = Object.fromEntries(FIGURES.map(([key], i) => [`media/next-figure-${key}.png`, new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, i])]));

/**
 * F3 §3.2's example: an MCQ whose stem figure and four options are pictures,
 * named by `[[img:<key>]]`, each a file in the bundle (`from: "file"`) or a
 * picture already in the library (`from: "media"`), with the Hinglish alt.
 */
export function pictureMcq(from: "file" | "media", over: Record<string, unknown> = {}) {
  return {
    schema: "parikshaa.content/mcq@1",
    slug: `apt-logical-next-figure-${from}`,
    version: 1,
    title: from === "file" ? "Which figure comes next" : "Which figure follows",
    tier: "public",
    text_language: "en",
    difficulty: "easy",
    section: "aptitude-logical",
    topic: "figure-series",
    tags: { topics: ["figure-series"] },
    authoring: { author: "Content tests", generated_with: "human", originality: "Written for Parikshaa's tests: our own figures and question." },
    kind: "mcq",
    stem: "Which figure comes next in the series?\n\n[[img:series]]",
    options: ["[[img:opt-a]]", "[[img:opt-b]]", "[[img:opt-c]]", "[[img:opt-d]]"],
    correct: 2,
    explanation: "### Understand\n\nThe dot moves one corner each step.\n\n### Plan\n\nFollow the dot clockwise round the square.\n\n### Solve\n\nAfter the bottom right corner comes the bottom left one.\n\n### Check\n\nA and B go back to earlier corners; D leaves the corners.",
    distractors: [
      { option: 0, mistake: "goes back to the first corner" },
      { option: 1, mistake: "stops at the second corner" },
      { option: 3, mistake: "moves the dot off the corners" },
    ],
    time_target_sec: 45,
    media: FIGURES.map(([key, alt], i) => ({ key, ...(from === "file" ? { file: `media/next-figure-${key}.png` } : { media: LIBRARY_PICTURE(i + 1) }), alt })),
    translations: {
      "hi-Latn": {
        title: from === "file" ? "Agla figure kaunsa" : "Uske baad kaunsa figure",
        stem: "Series me agla figure kaunsa aayega?\n\n[[img:series]]",
        options: ["[[img:opt-a]]", "[[img:opt-b]]", "[[img:opt-c]]", "[[img:opt-d]]"],
        explanation:
          "### Samjho\n\nHar step me dot ek kone aage jaata hai.\n\n### Plan\n\nDot ko ghadi ki disha me square ke charon taraf chalao.\n\n### Hal\n\nNeeche daayein kone ke baad neeche baayein kona aata hai.\n\n### Jaancho\n\nA aur B pichhle kone par laut-te hain; D kone chhod deta hai.",
        distractors: [
          { option: 0, mistake: "pehle kone par laut jaata hai" },
          { option: 1, mistake: "doosre kone par ruk jaata hai" },
          { option: 3, mistake: "dot ko kone se hata deta hai" },
        ],
        media: FIGURES.map(([key]) => ({ key, alt: FIGURES_HI[key] })),
      },
    },
    ...over,
  };
}

/** The dsa-cp track with v1.1 stages and a checkpoint, as stage S0's bundle could declare it. */
export const DSA_CP_TRACK_V11 = {
  ...DSA_CP_TRACK,
  stages: [
    { title: "Start: from zero to the first program", modules: ["How to learn", "First program and first mistakes"] },
    // Another stage's modules, which this bundle does not bring: named as the curriculum names them (slug or title).
    { title: "Foundations 1", modules: ["s1-variables-io", "s1-decisions", "Baar-baar karna: loops"] },
  ],
  checkpoints: [
    {
      id: "dsa-cp-s0-checkpoint",
      title: "Stage 0 checkpoint",
      after_module: "First program and first mistakes",
      minutes: 60,
      pass_percent: 80,
      sets: [["list-total", "apt-quant-two-numbers"], ["apt-logical-next-figure-file"]],
    },
  ],
  translations: {
    "hi-Latn": {
      ...DSA_CP_TRACK.translations["hi-Latn"],
      stages: ["Shuruaat: zero se pehla program", "Neev 1"],
      checkpoints: [{ id: "dsa-cp-s0-checkpoint", title: "Stage 0 ka checkpoint" }],
    },
  },
};

/** A v1.1 manifest whose dsa-cp track has stages and a checkpoint over this bundle's problems. */
export const MANIFEST_CHECKPOINTS = { ...MANIFEST_V11, bundle_id: "content-tests-v11-checkpoints", tracks: [...MANIFEST.tracks, DSA_CP_TRACK_V11] };
