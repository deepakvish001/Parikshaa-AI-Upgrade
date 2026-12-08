/**
 * The INPUT files of the batch runs, so a run needs no typing (owner, 8 Dec 2026: "bs problems create kar do"). Two
 * files under content/incoming/inputs/, both made here from the curriculum (docs/content/curriculum/dsa-cp.json) and
 * checked in; `node scripts/content-batch.mjs inputs` writes them again and `inputs --check` says when a checked-in one
 * differs (the test runs it):
 *
 * - checkpoint-S0-S3.txt: the 78 CHECKPOINT CARD boxes of P6 (reserved) for the S0-S3 checkpoint pools, S0 20, S1 24,
 *   S2 20, S3 14 (CONTENT-PROMPTS.md A1, DSA-CP §8: a first set and a retake set per stage). Each card names one main
 *   skill (a chapter of the stage and one of its objectives, spread over the stage so no two problems of a set test the
 *   same thing), the level and rating, the starter and statement rules of its stage (the pack's table under P6), and
 *   the other problems of its set, because a batch writes them all at once and none can see the others.
 * - contest-first-20.txt: 20 INPUT FOR P10 boxes, four sets of five (A-E) of the S3-S7 trunk (DSA-CP §10), with mixed
 *   ratings and topics from S2-S8 chapters (CONTEST_FIRST_20, checked against the curriculum).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const CURRICULUM = join(ROOT, "docs", "content", "curriculum", "dsa-cp.json");
export const INPUTS = join(ROOT, "content", "incoming", "inputs");
export const CHECKPOINT_FILE = "checkpoint-S0-S3.txt";
export const CONTEST_FILE = "contest-first-20.txt";
const AUTHOR = "Parikshaa content team";

/** The two sets of every S0-S3 checkpoint pool (DSA-CP §8: a first set, and a whole new retake set). */
export const SETS = Object.freeze([
  { id: "first", tag: "f", says: "first" },
  { id: "retake", tag: "r", says: "retake (a whole new set, for the learner who did not pass the first)" },
]);

/** Chapters whose problems are about a process, not a program a checkpoint can test (setup, mock rubric, a timed set). */
export const NOT_A_CHECKPOINT_SKILL = Object.freeze(["local-setup-and-debugger", "interview-basics-and-mock-rubric", "first-virtual-contest"]);

const NO_RATING = 'leave "rating" out (no rating at this level)';
const ALREADY_READ = "the input is already read into named variables; the learner writes the logic and the output";

/**
 * Each stage's pool, per set (CONTENT-PROMPTS.md, the table under P6's INPUT boxes; DSA-CP §8). `slots` in order,
 * easiest first: a level, how many, the rating, and for S0 the chapter and kind of each. `stub` says from which chapter
 * on an S2 starter has only main and the In class (dohraao-arrays: "input padhne ki lines khud likhna").
 */
export const CHECKPOINTS = Object.freeze({
  S0: {
    perSet: 10,
    time: "none (the S0 test is untimed): 10 problems, pass 8 of 10",
    knows: "printing and the variables the starter already read (at most a + or - on them); no if and no loops: S0 teaches neither",
    statement: "simple English base and Hinglish; glossary of English terms: no",
    // S0's three chapters with problems, by kind (CONTENT-PROMPTS.md: print, output format, fix-the-bug). Their
    // objectives are about the editor and the verdicts, so each problem gets an idea to start from instead (`angles`,
    // the first set's, then the retake's).
    slots: [
      {
        level: "L0",
        count: 3,
        rating: null,
        chapter: "hello-world-in-studio",
        kind: "print: the learner prints one or more lines that use the values the starter read",
        starter: ALREADY_READ,
        angles: [
          "a welcome line built from the name the starter read",
          "two lines: a fixed heading, then a line that uses two values the starter read",
          "a short ticket of three lines that mix fixed text and the values read",
          "a line that puts a word the starter read between fixed text",
          "the values read, printed one per line in the opposite order",
          "a two-line name card: the name, then the age read as a number",
        ],
      },
      {
        level: "L0",
        count: 3,
        rating: null,
        chapter: "errors-are-friends",
        kind: "fix the bug: the starter is the whole program with ONE real bug of the kind this chapter teaches; it compiles, runs and fails at least one test, and the statement says exactly what the program must print",
        starter: "the whole program with the one bug (a fix-the-bug problem, P6 section C)",
        angles: [
          "the program prints the wrong one of two variables",
          "a space is missing between two printed values",
          "a word is printed in the wrong case (the judge matches exactly)",
          "a missing newline joins two lines that must be separate",
          "a wrong escape sequence (a tab or a quote comes out wrong)",
          "a sum is printed with - where it needs + (a wrong operator)",
        ],
      },
      {
        level: "L0",
        count: 4,
        rating: null,
        chapter: "exact-output-format",
        kind: "exact output format: the values go out in an exact layout the statement shows",
        starter: ALREADY_READ,
        angles: [
          "three values on one line, single spaces, no space at the end",
          "each value on its own line",
          "a blank line between two blocks of output",
          "a tab between two columns, and a quote printed with \\\"",
          "a value after a label and a colon, with exact spacing (Total: 5)",
          "values separated by commas with no spaces",
          "a small box of fixed lines with the values inside, exactly as shown",
          "a line that ends in a full stop right after the value, no space before it",
        ],
      },
    ],
  },
  S1: {
    perSet: 12,
    time: "90 minutes for 12 problems, pass 9 of 12",
    knows: "what the chapters before it in S1 and the stage S0 teach; nothing from a later chapter or stage",
    statement: "simple English base and Hinglish; glossary of English terms: no",
    slots: [{ level: "L0", count: 12, rating: null, starter: ALREADY_READ }],
  },
  S2: {
    perSet: 10,
    time: "2 hours for 8 problems (6 L0 and 2 L1) drawn from this pool of 10, pass 6 of 8",
    knows: "what the chapters before it in S2 and the stages S0-S1 teach; nothing from a later chapter or stage",
    statement: "simple English base and Hinglish; glossary of English terms: no",
    stub: "dohraao-arrays",
    slots: [
      { level: "L0", count: 7, rating: null },
      { level: "L1", count: 3, rating: 800 },
    ],
  },
  S3: {
    perSet: 7,
    time: "2 hours for 7 problems, pass 5 of 7",
    knows: "what the chapters before it in S3 and the stages S0-S2 teach; nothing from a later chapter or stage",
    statement: 'contest-style English (the S3 checkpoint tests reading one) and its Hinglish twin; glossary of English terms: yes (a "glossary" of 3 to 8 English words of the statement a learner may not know)',
    slots: [
      { level: "L1", count: 3, rating: 800, starter: "only the template: fast I/O and an empty solve(); the learner reads the input and prints" },
      { level: "L1", count: 2, rating: 900, starter: "only the template: fast I/O and an empty solve(); the learner reads the input and prints" },
      { level: "L2", count: 2, rating: 1000, starter: "only the template: fast I/O and an empty solve(); the learner reads the input and prints" },
    ],
  },
});

const LEVEL_WORD = { L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" };

export const readCurriculum = (file = CURRICULUM) => JSON.parse(readFileSync(file, "utf8"));

/** A stage's chapters in order: `{ slug, objectives, problems, cf_rating, index }`. */
function stageChapters(curriculum, stage) {
  const level = curriculum.levels.find((l) => l.id === stage);
  if (level === undefined) throw new Error(`the curriculum has no stage ${stage}`);
  return level.modules.flatMap((m) => m.chapters).map((c, index) => ({ ...c, index }));
}

/**
 * The chapters of one set's slots, in slot order. The slots of a level, together k of them over the E chapters that
 * have problems at that level, take for set s and slot j the chapter at floor((2j + s)·E / 2k): the two sets
 * interleave along the stage, so together they cover it twice as finely as one set would. A chapter another slot of
 * the set already took passes to the next free one. A slot with its own `chapter` (S0) takes that one.
 */
function setChapters(spec, all, testable, s) {
  const taken = new Set();
  const out = [];
  const levels = [...new Set(spec.slots.map((slot) => slot.level))];
  for (const level of levels) {
    const slots = spec.slots.filter((slot) => slot.level === level);
    const fixed = slots.filter((slot) => slot.chapter !== undefined);
    for (const slot of fixed) for (let j = 0; j < slot.count; j++) out.push({ slot, chapter: all.find((c) => c.slug === slot.chapter), j });
    const free = slots.filter((slot) => slot.chapter === undefined);
    const k = free.reduce((n, slot) => n + slot.count, 0);
    if (k === 0) continue;
    const eligible = testable.filter((c) => (c.problems?.[level] ?? 0) > 0);
    if (eligible.length === 0) throw new Error(`no chapter with ${level} problems`);
    const picked = [];
    for (let j = 0; j < k; j++) {
      let at = Math.floor(((2 * j + s) * eligible.length) / (2 * k));
      for (let tries = 0; tries < eligible.length && taken.has(eligible[at].slug); tries++) at = (at + 1) % eligible.length;
      taken.add(eligible[at].slug);
      picked.push(eligible[at]);
    }
    // In the curriculum's order, the earlier chapters on the lower ratings.
    picked.sort((a, b) => a.index - b.index);
    let next = 0;
    for (const slot of free) for (let j = 0; j < slot.count; j++) out.push({ slot, chapter: picked[next++], j });
  }
  return out;
}

/**
 * The checkpoint cards of one stage: one per problem of each set, `{ stage, set, n, key, prefix, level, chapter, text }`,
 * easiest first in each set (setChapters). Each use of a chapter takes its next objective, the first set's uses first,
 * so a chapter used in both sets is asked about two different things; an S0 problem takes its slot's next angle.
 */
export function checkpointCards(curriculum, stage) {
  const spec = CHECKPOINTS[stage];
  const all = stageChapters(curriculum, stage);
  const testable = all.filter((c) => !NOT_A_CHECKPOINT_SKILL.includes(c.slug) && Object.values(c.problems ?? {}).some((n) => n > 0));
  const plans = SETS.map((_, s) => setChapters(spec, all, testable, s));
  const used = new Map();
  for (const [s, set] of plans.entries()) {
    for (const p of set) {
      const u = used.get(p.chapter.slug) ?? 0;
      used.set(p.chapter.slug, u + 1);
      p.objective = p.chapter.objectives[u % p.chapter.objectives.length];
      if (p.slot.angles !== undefined) p.angle = p.slot.angles[s * p.slot.count + p.j];
    }
  }
  const lower = stage.toLowerCase();
  const prefixOf = (s, n) => `chk-${lower}-${SETS[s].tag}${String(n).padStart(2, "0")}-`;
  const one = (s, p, n) => `${prefixOf(s, n)}…: ${p.angle === undefined ? `${p.chapter.slug}, "${p.objective}"` : `${p.slot.kind.split(":")[0]}, ${p.angle}`}`;
  const stubFrom = spec.stub === undefined ? Infinity : all.findIndex((c) => c.slug === spec.stub);
  const cards = [];
  for (const [s, set] of SETS.entries()) {
    plans[s].forEach((p, i) => {
      const n = i + 1;
      const prefix = prefixOf(s, n);
      const starter =
        p.slot.starter ??
        (p.chapter.index >= stubFrom
          ? "only main and the In class: the learner reads the input, solves and prints (from dohraao-arrays on, S2 starters have no input lines)"
          : "main reads the input, calls one function and prints; the learner fills a stub of that function, with the right parameter and return types, that returns a default");
      const lines = [
        "CHECKPOINT CARD",
        "purpose: checkpoint (reserved: true; no placement; no seo)",
        `stage: ${stage} · set: ${set.says} · problem ${n} of ${spec.perSet}`,
        `slug prefix: ${prefix}`,
        `level: ${p.slot.level} (${LEVEL_WORD[p.slot.level]}) · the set's time: ${spec.time}`,
        `rating: ${p.slot.rating === null ? NO_RATING : p.slot.rating}`,
        ...(p.slot.kind === undefined ? [] : [`kind: ${p.slot.kind}`]),
        p.angle === undefined
          ? `this problem's main skill: chapter ${p.chapter.slug} (${stage}): "${p.objective}" (the curriculum's objective, in Hinglish)`
          : `this problem's main skill: chapter ${p.chapter.slug} (${stage}); the idea to start from (make the story your own): ${p.angle}`,
        `it may also use: ${spec.knows}`,
        `chapters it may test: ${testable.map((c) => c.slug).join(", ")}`,
        `starter: ${starter}`,
        `statement: ${spec.statement}`,
        `other problems of this set (do not repeat an idea; each is written at the same time as this one): ${plans[s]
          .map((q, k) => (k === i ? null : one(s, q, k + 1)))
          .filter((x) => x !== null)
          .join("; ")}`,
      ];
      if (s > 0) {
        const same = plans[0].map((q, k) => ({ q, k })).filter(({ q }) => q.chapter.slug === p.chapter.slug);
        if (same.length > 0) lines.push(`the first set's problems on the same chapter (do not reuse their idea, story or input shape): ${same.map(({ q, k }) => one(0, q, k + 1)).join("; ")}`);
      }
      lines.push(`author: ${AUTHOR}`);
      cards.push({ stage, set: set.id, n, key: prefix.replace(/-$/, ""), prefix, level: p.slot.level, chapter: p.chapter.slug, text: lines.join("\n") });
    });
  }
  return cards;
}

/** Every S0-S3 checkpoint card, S0 first; 78 in all. */
export const allCheckpointCards = (curriculum) => ["S0", "S1", "S2", "S3"].flatMap((stage) => checkpointCards(curriculum, stage));

/**
 * The first 20 contest problems: four sets of five (A-E, easiest first) of the S3-S7 trunk (DSA-CP §10: 20 sets of 5),
 * spread over it (sets 1, 7, 14 and 20), each with the stages the learner has done by then (`knows`) and two topic
 * chapters per problem from S2-S8. The rating gives the level: under 1200 L1, under 1600 L2, else L3.
 */
export const CONTEST_FIRST_20 = Object.freeze([
  {
    set: "tr-01",
    nth: 1,
    knows: "S3",
    problems: [
      { letter: "A", rating: 800, topics: ["simulation-and-implementation", "string-patterns"] },
      { letter: "B", rating: 900, topics: ["frequency-arrays", "sorting-with-comparators"] },
      { letter: "C", rating: 1000, topics: ["constraints-to-algorithm", "two-d-arrays"] },
      { letter: "D", rating: 1100, topics: ["hash-sets-and-maps", "story-to-code"] },
      { letter: "E", rating: 1200, topics: ["ordered-sets-and-maps", "library-algorithms-and-utilities"] },
    ],
  },
  {
    set: "tr-07",
    nth: 7,
    knows: "S4",
    problems: [
      { letter: "A", rating: 900, topics: ["number-theory-basics", "simulation-and-implementation"] },
      { letter: "B", rating: 1000, topics: ["prefix-sums", "hashing-patterns"] },
      { letter: "C", rating: 1200, topics: ["two-pointers", "sorting-with-comparators"] },
      { letter: "D", rating: 1400, topics: ["binary-search-on-answer", "greedy-basics"] },
      { letter: "E", rating: 1600, topics: ["prefix-sum-with-hashmap", "bitmask-subsets-and-xor-tricks"] },
    ],
  },
  {
    set: "tr-14",
    nth: 14,
    knows: "S6",
    problems: [
      { letter: "A", rating: 1000, topics: ["stack-applications", "constructive-basics"] },
      { letter: "B", rating: 1200, topics: ["intervals", "greedy-with-sorting-and-heap"] },
      { letter: "C", rating: 1400, topics: ["bfs-and-dfs", "grid-graphs"] },
      { letter: "D", rating: 1600, topics: ["monotonic-stack", "prefix-sums"] },
      { letter: "E", rating: 1800, topics: ["dijkstra", "binary-search-on-answer"] },
    ],
  },
  {
    set: "tr-20",
    nth: 20,
    knows: "S8",
    problems: [
      { letter: "A", rating: 1100, topics: ["dp-introduction", "greedy-basics"] },
      { letter: "B", rating: 1300, topics: ["dp-grids", "matrix-patterns"] },
      { letter: "C", rating: 1500, topics: ["disjoint-set-union", "pattern-recognition-playbook"] },
      { letter: "D", rating: 1700, topics: ["dp-lis", "online-assessment-strategy"] },
      { letter: "E", rating: 1900, topics: ["dp-on-trees-intro", "hard-interview-set"] },
    ],
  },
]);

export const contestLevel = (rating) => (rating < 1200 ? "L1" : rating < 1600 ? "L2" : "L3");
const band = (cf) => {
  const m = /^(\d+)(?:-(\d+))?$/.exec(String(cf ?? ""));
  return m === null ? null : [Number(m[1]), Number(m[2] ?? m[1])];
};

/**
 * The contest boxes, `{ set, letter, key, level, rating, text }`; throws when a spec does not fit the curriculum: a
 * topic chapter that is not in S2-S8 or comes after what the set's learner knows, a rating outside every topic
 * chapter's band, letters out of order, or ratings that do not rise inside a set.
 */
export function contestBoxes(curriculum, specs = CONTEST_FIRST_20) {
  const where = new Map();
  for (const level of curriculum.levels) for (const m of level.modules) for (const c of m.chapters) where.set(c.slug, { stage: level.id, cf: band(c.cf_rating) });
  const stageNo = (s) => Number(s.slice(1));
  const boxes = [];
  for (const set of specs) {
    const letters = set.problems.map((p) => p.letter).join("");
    if (letters !== "ABCDE".slice(0, set.problems.length)) throw new Error(`${set.set}: letters ${letters}, not A, B, C ... in order`);
    set.problems.forEach((p, i) => {
      if (i > 0 && p.rating <= set.problems[i - 1].rating) throw new Error(`${set.set} ${p.letter}: rating ${p.rating} does not rise from ${set.problems[i - 1].rating}`);
      for (const t of p.topics) {
        const w = where.get(t);
        if (w === undefined) throw new Error(`${set.set} ${p.letter}: no chapter "${t}" in the curriculum`);
        if (stageNo(w.stage) < 2 || stageNo(w.stage) > 8) throw new Error(`${set.set} ${p.letter}: ${t} is in ${w.stage}, not S2-S8`);
        if (stageNo(w.stage) > stageNo(set.knows)) throw new Error(`${set.set} ${p.letter}: ${t} is in ${w.stage}, after what the set's learner knows (${set.knows})`);
      }
      if (!p.topics.some((t) => where.get(t).cf !== null && p.rating >= where.get(t).cf[0] && p.rating <= where.get(t).cf[1])) throw new Error(`${set.set} ${p.letter}: rating ${p.rating} is outside the band of every topic (${p.topics.join(", ")})`);
    });
    for (const [i, p] of set.problems.entries()) {
      const level = contestLevel(p.rating);
      const topics = p.topics.map((t) => `${t} (${where.get(t).stage})`).join(", ");
      const others = set.problems
        .filter((_, k) => k !== i)
        .map((q) => `${q.letter}: ${contestLevel(q.rating)}, rating ${q.rating}, ${q.topics.join(" + ")}`)
        .join("; ");
      const text = [
        "INPUT FOR P10",
        `contest set: ${set.set}  (the S3-S7 trunk sets, DSA-CP §10: set ${set.nth} of 20; ${set.problems.length} problems A-${set.problems[set.problems.length - 1].letter}, easiest first)`,
        `letter: ${p.letter} · level: ${level} · rating: ${p.rating}`,
        `topics allowed (from the stage's chapters, no tag shown to learners): ${topics}`,
        `the learner knows: the stages S0 to ${set.knows}; nothing from a later stage`,
        `other problems of this set (do not repeat a topic or an idea; each is written at the same time as this one): ${others}`,
        `author: ${AUTHOR}`,
      ].join("\n");
      boxes.push({ set: set.set, letter: p.letter, key: `ct-${set.set}-${p.letter.toLowerCase()}`, level, rating: p.rating, text });
    }
  }
  return boxes;
}

/** A file of boxes: a short header for the owner (Hinglish), then the boxes, one blank line between. */
function inputFile(header, boxes) {
  return `${header.join("\n")}\n\n${boxes.map((b) => b.text).join("\n\n")}\n`;
}

/** The two files' text by name. */
export function inputFiles(curriculum = readCurriculum()) {
  const cards = allCheckpointCards(curriculum);
  const count = (stage) => cards.filter((c) => c.stage === stage).length;
  const boxes = contestBoxes(curriculum);
  return {
    [CHECKPOINT_FILE]: inputFile(
      [
        "# S0-S3 checkpoint ke coding sawaal: P6 ke CHECKPOINT CARD boxes (reserved pool)",
        `# ${cards.length} cards: S0 ${count("S0")} · S1 ${count("S1")} · S2 ${count("S2")} · S3 ${count("S3")} (har stage ka pehla set, phir retake set).`,
        "# Ye file haath se nahi badalti: `node scripts/content-batch.mjs inputs` ise curriculum (dsa-cp.json) se banata hai.",
        "# Chalana: CONTENT-PROMPTS.md Hissa C, \"Batch se chalana\" (plan --job P6 --input <ye file> --stage S0 ...).",
      ],
      cards,
    ),
    [CONTEST_FILE]: inputFile(
      [
        "# Contest ke pehle 20 original sawaal: P10 ke INPUT boxes (S3-S7 trunk ke 4 set × 5, sets 1, 7, 14, 20)",
        "# Ratings 800-1900, levels L1-L3, topics S2-S8 ke chapters se (CONTEST_FIRST_20, scripts/content-batch-inputs.mjs).",
        "# Ye file haath se nahi badalti: `node scripts/content-batch.mjs inputs` ise banata hai.",
        "# Chalana: CONTENT-PROMPTS.md Hissa C, \"Batch se chalana\" (plan --job P10 --input <ye file>).",
      ],
      boxes,
    ),
  };
}
