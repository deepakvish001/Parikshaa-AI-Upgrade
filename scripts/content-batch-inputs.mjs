/**
 * The INPUT files of the batch runs, so a run needs no typing (owner, 8 Dec 2026: "bs problems create kar do"). Two
 * files under content/incoming/inputs/, both made here from the curriculum (docs/content/curriculum/dsa-cp.json) and
 * checked in; `node scripts/content-batch.mjs inputs` writes them again and `inputs --check` says when a checked-in one
 * differs (the test runs it):
 *
 * - checkpoint-S0-S3.txt: the 78 CHECKPOINT CARD boxes of P6 (reserved) for the S0-S3 checkpoint pools, S0 20, S1 24,
 *   S2 20, S3 14 (CONTENT-PROMPTS.md A1, DSA-CP §8: a first set and a retake set per stage). Each card names one main
 *   skill (a chapter of the stage and one of its objectives a program can show, NOT_CODABLE; spread over the stage so
 *   no two problems of a set test the same thing), the level and rating, the starter and statement rules of its stage
 *   (the pack's table under P6), the other problems of its set, because a batch writes them all at once and none can see
 *   the others, and the related candidates: real slugs for the problem's "related" (the schema wants 2 or more).
 * - contest-first-20.txt: 20 INPUT FOR P10 boxes, four sets of five (A-E) of the S3-S7 trunk (DSA-CP §10), with mixed
 *   ratings and topics from S2-S8 chapters (CONTEST_FIRST_20, checked against the curriculum), and related candidates.
 *
 * The related candidates come from content/launch (S0-S5: the chapter's problems) and, for an S6+ topic, from its
 * chapter card's own list (CHAPTER-CARDS-S6-S12.md); so `inputs --check` also says when those changed under a file.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CARDS } from "./content-chapter-cards.mjs";
import { launchIndex } from "./content-prompt-inputs.mjs";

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

/**
 * The S1-S3 objectives a checkpoint's coding problem cannot test, by chapter, word for word as the curriculum has them
 * (a test holds each to it). A card's main skill is its chapter's next objective NOT listed here, and a chapter with
 * none left is not a checkpoint skill. Three kinds:
 * - reading the input where the stage's starter already reads it (S1; S2 before dohraao-arrays);
 * - what the checkpoint's MCQs test (the curriculum's checkpoint text: S1 "output batao, trace table bharo", S3
 *   "complexity batao, sahi container chuno"): an output or a cost worked out by hand, a trace table;
 * - what no program's output shows: an explanation, a drawing, an estimate, a process (paper, debugging, a diary), a
 *   style (names, a shorter operator, for or while), one language's own trap, or a fix-the-bug where the starter is not
 *   the buggy program.
 */
export const NOT_CODABLE = Object.freeze({
  // S1
  "variables-and-data-types": ["Naming ke niyam aur achhe naam rakhna", "10^9, 2·10^9, 1e9 aur 2^31 − 1 jaise bade number padh kar batana ki int me aayega ya long chahiye"],
  "reading-input": [
    "Ek line se ek ya kai numbers padhna",
    "Shabd aur poori line padhna",
    "Input format padh kar variables ka kram tay karna",
    "Starter ke taiyaar input (C++ cin, Java `In` dabba) ko bina dar ke use karna, aur `throws IOException` ka matlab itna jaanna ki input me dikkat par Java exception de sakta hai",
  ],
  "arithmetic-operators": ["Integer division aur % ka nateeja haath se nikaalna", "Operator precedence ke saath expression ka nateeja batana", "++, --, += jaise shortcut sahi jagah use karna"],
  "overflow-and-big-numbers": ["int ki seema (2^31 − 1) yaad rakhna aur overflow pehchaanna", "Overflow wale galat output ko debug karna"],
  "casting-and-math-functions": ["int aur double ke beech casting aur uska asar batana"],
  "if-else-basics": ["= aur == ka farq pakadna", "Java me do shabd `a.equals(b)` se milana (== se nahi; wajah S2 me)"],
  "logical-operators": ["De Morgan se condition ulta karna"],
  "else-if-and-switch": ["Ladder me conditions ka kram kyun matter karta hai batana", "Ternary operator se chhota faisla likhna"],
  "dohraao-decisions": ["Kai shart wale sawaal ka decision table banana", "Lambi if-else ko saaf aur chhota karna"],
  "while-loop": ["Loop ke teen hisse: shuruaat, shart, badlaav pehchaanna", "Infinite loop pehchaan kar rokna"],
  "for-loop": ["Kab for aur kab while chunna"],
  "loop-tracing-and-off-by-one": ["Trace table bana kar kisi bhi loop ka output batana", "Loop invariant ko seedhe shabdon me likhna", "Galat loop ko sudhaarna"],
  "break-continue-do-while": ["do-while kab kaam aata hai (kam se kam ek baar)"],
  "nested-loops": ["Nested loop ka trace table se dry run karna", "Nested loop ka kaam (n × n) gin-na"],
  "pattern-printing": ["Pattern ko kaagaz par grid bana kar todna"],
  "multiple-test-cases": ["T test cases wala input padh kar har case ka jawab dena", "Sample input ko apne code par chala kar milaana"],
  "dohraao-loops": ["Apne code ka trace table bana kar galti dhundhna"],
  // S2
  "functions-basics": ["void aur value lautane wale function ka farq", "Function ka dry run: call kahan gaya, kya laut kar aaya"],
  "dohraao-functions": ["Parameter, return aur declaration ki galti pakadna"],
  "arrays-intro": ["Array banana, n values padhna aur chhapna", "Index 0 se n − 1 tak ka niyam aur out-of-bounds samajhna", "Array ka dry run table banana"],
  "scope-and-parameter-passing": ["Local aur global variable ka scope batana", "Pass by value me copy kyun banti hai samajhna", "Array ko function me bhej kar dikhana ki badlaav caller ko kyun dikhta hai (C++ vector& aur Java int[])"],
  "array-modification": ["Naye array me copy vs in-place ka farq batana"],
  "frequency-arrays": ["Kab count array kaam nahi karta (badi values) samajhna"],
  "two-d-arrays": ["n × m grid padhna aur chhapna"],
  "dynamic-arrays": ["Fixed array vs dynamic array kab chunna", "Bina size jaane input jama karna"],
  "story-to-code": ["Chhota example haath se hal karke phir code likhna", "Polya ke 4 kadam ka saada roop use karna"],
  "dohraao-arrays": ["Off-by-one aur reset ki galtiyan pakadna"],
  "string-building-and-lines": ["Loop me string jodne ka n² kaam wala jaal pehchaanna (iska naam S3 me)"],
  "recursion-intro": ["Base case aur recursive case pehchaanna", "Call stack ko dabbon ki tower ki tarah draw karna", "Base case bhoolne ka nateeja (stack overflow) samajhna"],
  "recursion-arrays-strings": ["Fibonacci recursion se aur ye dheema kyun (recursion tree)", "Recursion ko loop me badalna (aur ulta)"],
  "dohraao-foundations": ["Har sawaal me Polya ke 4 kadam likhna", "Apni galti-diary se 5 sabse aam galtiyan dhundh kar theek karna"],
  // S3
  "math-for-complexity": [
    "2^k aur 10^k ki table se bade numbers (10^9, 2^30, 2^60) ka andaaza lagana",
    "log₂ n ko 'kitni baar aadha karein to 1 bache' ki tarah samjhana",
    "n/1 + n/2 + … + n/n ≈ n ln n (harmonic loop) ka matlab batana",
    "Growth table (n, n log n, n², 2^n, n!) se batana ki n = 10^5 par kaun chalega",
  ],
  "time-complexity-big-o": ["Loop dekh kar operations gin-na aur Big-O batana", "O(1), O(log n), O(n), O(n log n), O(n²), O(2^n) ki tulna", "Alag loops (jod) aur nested loops (guna) ka farq", "Space complexity ka matlab samajhna"],
  "constraints-to-algorithm": ["~10^8 saade operations/second se andaaza lagana", "Java aur C++ ke time limit farq ko samajhna"],
  "memory-stack-and-heap": [
    "Stack aur heap me kya rakha jaata hai, ye udaharan se bata sake",
    "Function call ke stack frame aur recursion ki gehrai ka rishta samjhe",
    "Space complexity gin kar memory limit (256 MB) se tulna kare",
    "Bada local array kyun crash karta hai aur global/vector/new kyun nahi, ye bata sake",
  ],
  "classes-and-objects-for-dsa": ["static aur instance members ka farq bataye", "Encapsulation (private data, public methods) ka matlab ek udaharan se samjhaye"],
  "generics-templates-and-boxing": ["Generic function/class ka matlab aur fayda samjhe", "Java me int vs Integer, autoboxing aur uske jaal pehchaane", "`Integer == Integer` ka bug (-128..127 cache) samjhe", "C++ template function likh sake"],
  "containers-overview": ["vector/ArrayList aur deque/ArrayDeque ke kaam aur complexity batana", "Iterator aur for-each se chalna", "Sahi container chunne ki table banana"],
  "sorting-with-comparators": ["Stable sort ka matlab aur kab chahiye", "Galat comparator (strict weak ordering tootna) pehchaanna"],
  "hash-sets-and-maps": ["Hash table (buckets, collision, load factor) samjha sake", "Ordered vs hash container kab, ye bata sake", "Jaane ki worst case O(n) bhi hota hai (bachaav S4 `hashing-pitfalls` me)", "insert/find/erase ka output trace karke batana (API drills)"],
  "ordered-sets-and-maps": ["Samjhe ki andar balanced BST (red-black tree) hai"],
  "stack-queue-deque-pq-apis": ["C++ aur Java me sahi class chun sake (Java me `Stack` nahi, `ArrayDeque`)"],
  "library-algorithms-and-utilities": ["Java `Arrays`/`Collections` utilities (binarySearch, fill, frequency, max) use kare", "Streams kab theek aur kab dheeme, samjhe"],
  "dohraao-containers": ["Har operation ki complexity bolkar batana", "C++ aur Java ke container jaal (m[key], Integer ==, PQ default, ArrayDeque null) pakadna", "30 minute ke timed mini-checkpoint me 4/6 karna"],
  "fast-io-and-template": ["Apna practice/contest template banana aur samajhna", "Debug output stderr par bhejna", "Output buffer aur flush ka matlab"],
  "language-pitfalls": ["C++ aur Java ke aam 15 jaal pehchaan kar bacha sake", "Loop ke dauraan collection badalne ka bug pehchaane"],
  "problem-solving-framework": ["Statement padh kar input, output aur shartein apne shabdon me likh sake", "Chhote examples aur edge cases khud bana sake", "Code se pehle pseudocode aur complexity bataye", "Sochte hue bolna (think aloud) shuru kare"],
  "reading-cp-statements": [
    "Verdicts (AC, WA, TLE, MLE, RE, CE, Idleness) ka matlab aur pehla ilaaj jaanta hai",
    "English statement ke aam shabd (permutation, subsequence vs subarray, lexicographically smallest, pairwise distinct, at most, modulo, print any) ka sahi matlab batana; 4 sawaal English statement me",
  ],
  "cf-800-archetypes": ["800 rating ke 8 aam roop pehchaan sakta hai (parity, min/max, sorting, counting, simple greedy, YES/NO construction, digits, chhoti range me brute)", "Har roop ke liye pehla sawaal jo khud se poochna hai bata sakta hai"],
  "ladder-800": ["Contest jaisi time-limit me sawaalon ka kram aur samay tay kare", "Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe", "Is stage ke 10 sabse aam jaal pehchaan kar unse bache"],
});

/** A chapter's objectives a checkpoint problem can test (NOT_CODABLE left out), in the curriculum's order. */
export const codableObjectives = (chapter) => (chapter.objectives ?? []).filter((o) => !(NOT_CODABLE[chapter.slug] ?? []).includes(o));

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

const rank = (level) => Number(String(level).slice(1));

/**
 * The problems a box may name in "related" (P6 section A: "2 to 4 slugs from the INPUT ...; never invent a slug"), by
 * chapter: `{ slug, stage, level, position }` each. A chapter of S0-S5 has its problems in content/launch (`launch`, a
 * launchIndex; reserved ones left out), by their placement position; an S6+ chapter has its card's own "related
 * candidates" list (CHAPTER-CARDS-S6-S12.md), in the card's order. A chapter with neither has none.
 */
export function relatedPool({ launch = launchIndex(), cardsText = readFileSync(CARDS, "utf8") } = {}) {
  const pool = new Map();
  for (const p of launch.problems.values()) {
    const item = JSON.parse(readFileSync(p.file, "utf8"));
    if (item.reserved === true) continue;
    if (!pool.has(p.chapter)) pool.set(p.chapter, []);
    pool.get(p.chapter).push({ slug: p.slug, stage: p.stage, level: item.level, position: item.placement?.[0]?.position ?? Infinity });
  }
  for (const m of String(cardsText).matchAll(/```text\n(CHAPTER CARD · [^\n]*\n[\s\S]*?)\n```/g)) {
    const head = /^CHAPTER CARD · .* · (S\d+) · ([a-z0-9-]+)\s*$/.exec(m[1].split("\n")[0]);
    if (head === null || pool.has(head[2])) continue;
    const lines = m[1].split("\n");
    const at = lines.findIndex((l) => l.startsWith("related candidates"));
    const list = [];
    for (const line of at < 0 ? [] : lines.slice(at + 1)) {
      const r = /^- ([a-z0-9-]+) \((S\d+), (L[0-4])\)/.exec(line);
      if (r === null) break;
      list.push({ slug: r[1], stage: r[2], level: r[3], position: list.length });
    }
    pool.set(head[2], list);
  }
  for (const list of pool.values()) list.sort((a, b) => a.position - b.position || a.slug.localeCompare(b.slug));
  return pool;
}

/**
 * Up to `n` of a chapter's candidates for a problem at `level`: none harder while an easier or equal one is left, the
 * nearest level first, then the earliest; so a new problem later in a chapter does not change the pick.
 */
export function pickRelated(candidates, level, n) {
  const key = (p) => [rank(p.level) > rank(level) ? 1 : 0, Math.abs(rank(p.level) - rank(level)), p.position];
  const byKey = (a, b) => {
    const [x, y] = [key(a), key(b)];
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || a.slug.localeCompare(b.slug);
  };
  return [...candidates].sort(byKey).slice(0, n);
}

/** The box's related line: the slugs easier to harder (stage, then level), each with its stage and level. */
function relatedLine(picked, where) {
  if (picked.length < 2) throw new Error(`${where}: ${picked.length} related candidate(s); the schema wants 2 (content/launch or the chapter card)`);
  const sorted = [...picked].sort((a, b) => rank(a.stage) - rank(b.stage) || rank(a.level) - rank(b.level) || a.position - b.position);
  return `related candidates (our problems that exist; put 2 to 4 of them in "related", easier to harder; never another slug): ${sorted.map((p) => `${p.slug} (${p.stage}, ${p.level})`).join(", ")}`;
}

/**
 * The checkpoint cards of one stage: one per problem of each set, `{ stage, set, n, key, prefix, level, chapter, text }`,
 * easiest first in each set (setChapters). Each use of a chapter takes its next objective a program can show
 * (codableObjectives), the first set's uses first, so a chapter used in both sets is asked about two different things;
 * an S0 problem takes its slot's next angle. `related` (relatedPool) gives each card 4 candidates of its chapter.
 */
export function checkpointCards(curriculum, stage, related = relatedPool()) {
  const spec = CHECKPOINTS[stage];
  const all = stageChapters(curriculum, stage);
  const testable = all.filter((c) => !NOT_A_CHECKPOINT_SKILL.includes(c.slug) && Object.values(c.problems ?? {}).some((n) => n > 0) && codableObjectives(c).length > 0);
  const plans = SETS.map((_, s) => setChapters(spec, all, testable, s));
  const used = new Map();
  for (const [s, set] of plans.entries()) {
    for (const p of set) {
      const u = used.get(p.chapter.slug) ?? 0;
      used.set(p.chapter.slug, u + 1);
      const codable = codableObjectives(p.chapter);
      p.objective = codable[u % codable.length];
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
      lines.push(relatedLine(pickRelated(related.get(p.chapter.slug) ?? [], p.slot.level, 4), `${prefix} (${p.chapter.slug})`));
      lines.push(`author: ${AUTHOR}`);
      cards.push({ stage, set: set.id, n, key: prefix.replace(/-$/, ""), prefix, level: p.slot.level, chapter: p.chapter.slug, text: lines.join("\n") });
    });
  }
  return cards;
}

/** Every S0-S3 checkpoint card, S0 first; 78 in all. */
export const allCheckpointCards = (curriculum, related = relatedPool()) => ["S0", "S1", "S2", "S3"].flatMap((stage) => checkpointCards(curriculum, stage, related));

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
 * chapter's band, letters out of order, or ratings that do not rise inside a set. Each box names 4 related candidates
 * (relatedPool), 2 from each topic chapter (more from one when the other has fewer), nearest the problem's level.
 */
export function contestBoxes(curriculum, specs = CONTEST_FIRST_20, related = relatedPool()) {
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
        relatedLine(contestRelated(p.topics, level, related), `ct-${set.set}-${p.letter.toLowerCase()}`),
        `author: ${AUTHOR}`,
      ].join("\n");
      boxes.push({ set: set.set, letter: p.letter, key: `ct-${set.set}-${p.letter.toLowerCase()}`, level, rating: p.rating, text });
    }
  }
  return boxes;
}

/** A contest problem's 4 related candidates: 2 per topic chapter in turn, nearest its level, none twice. */
function contestRelated(topics, level, related, n = 4) {
  const lists = topics.map((t) => pickRelated(related.get(t) ?? [], level, n));
  const picked = [];
  for (let k = 0; picked.length < n && lists.some((l) => l.length > k); k++) {
    for (const l of lists) if (l[k] !== undefined && picked.length < n && !picked.some((p) => p.slug === l[k].slug)) picked.push(l[k]);
  }
  return picked;
}

/** A file of boxes: a short header for the owner (Hinglish), then the boxes, one blank line between. */
function inputFile(header, boxes) {
  return `${header.join("\n")}\n\n${boxes.map((b) => b.text).join("\n\n")}\n`;
}

/** The two files' text by name; `pool` is relatedPool's options (content/launch and the chapter cards). */
export function inputFiles(curriculum = readCurriculum(), pool = {}) {
  const related = relatedPool(pool);
  const cards = allCheckpointCards(curriculum, related);
  const count = (stage) => cards.filter((c) => c.stage === stage).length;
  const boxes = contestBoxes(curriculum, CONTEST_FIRST_20, related);
  return {
    [CHECKPOINT_FILE]: inputFile(
      [
        "# S0-S3 checkpoint ke coding sawaal: P6 ke CHECKPOINT CARD boxes (reserved pool)",
        `# ${cards.length} cards: S0 ${count("S0")} · S1 ${count("S1")} · S2 ${count("S2")} · S3 ${count("S3")} (har stage ka pehla set, phir retake set).`,
        "# Ye file haath se nahi badalti: `node scripts/content-batch.mjs inputs` ise curriculum (dsa-cp.json) aur content/launch (related) se banata hai.",
        "# Chalana: CONTENT-PROMPTS.md Hissa C, \"Batch se chalana\" (plan --job P6 --input <ye file> --stage S0 ...).",
      ],
      cards,
    ),
    [CONTEST_FILE]: inputFile(
      [
        "# Contest ke pehle 20 original sawaal: P10 ke INPUT boxes (S3-S7 trunk ke 4 set × 5, sets 1, 7, 14, 20)",
        "# Ratings 800-1900, levels L1-L3, topics S2-S8 ke chapters se (CONTEST_FIRST_20, scripts/content-batch-inputs.mjs).",
        "# Ye file haath se nahi badalti: `node scripts/content-batch.mjs inputs` ise banata hai (related: content/launch aur chapter cards se).",
        "# Chalana: CONTENT-PROMPTS.md Hissa C, \"Batch se chalana\" (plan --job P10 --input <ye file>).",
      ],
      boxes,
    ),
  };
}
