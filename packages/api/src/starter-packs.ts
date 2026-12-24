import { questionId, type OrgId, type Question } from "@parikshaa/core";
import { practiceStaff, type PracticeStore, type PrepStore } from "@parikshaa/store";
import { APTITUDE_STARTER } from "./content/aptitude-starter.js";
import { CS_FUNDAMENTALS } from "./content/cs-fundamentals.js";
import { DSA_STARTER } from "./content/dsa-starter.js";
import { DSA_BETTER, DSA_TEXT } from "./content/dsa-starter-text.js";
import type { AptitudePack, CsPack, DsaPack, SqlPack } from "./content/packs.js";
import { SQL_STARTER } from "./content/sql-starter.js";
import { PracticeError, slugOf } from "./practice.js";
import type { PrepService } from "./prep.js";

/**
 * Starter packs (ROADMAP §16): content a practice site takes in with one
 * click, so it does not open empty.
 *
 * - CS fundamentals, from Parikshaa-New's question bank: a lesson per topic,
 *   each question in it a practice MCQ whose editorial is the answer, and a
 *   track of them by subject.
 * - SQL: problems that run on SQLite, each with its approaches, and a track.
 * - DSA: 40 problems written for Parikshaa (the Sahayak eval's), each with a
 *   first hint, its brute force and optimal approaches, and a track by topic.
 * - Aptitude (K2-8): quant, logical reasoning and verbal questions written for
 *   Parikshaa, each with its worked explanation, and a track by section. It
 *   waits for the owner's approval of its content (F6): see PENDING_PACKS.
 *
 * A pack is taken in once: its track's address says it is there. Everything
 * it adds is the site's own afterwards, to change or hide like anything else.
 */

/**
 * The packs a site is offered: the API's list and the names it takes. Only coding packs: the owner took the theory
 * MCQs back (15 Dec 2026, tracker "Faisle"), so cs-fundamentals waits in PENDING_PACKS, and a site that took it hides
 * it with `practice-pack-cli.js --pack cs-fundamentals --hide` (nothing deleted; `--show` publishes the whole track again, so not an exact undo of items unpublished by hand).
 */
export const PACKS = ["sql-starter", "dsa-starter"] as const;
export type PackName = (typeof PACKS)[number];

/**
 * Packs written and tested but offered to no site until the owner approves
 * their content (F6; tracker "Faisle", 10 Nov 2026): the API neither lists nor
 * takes them. Approval moves a name into PACKS (then `npm run openapi`).
 */
export const PENDING_PACKS = ["cs-fundamentals", "aptitude-starter"] as const;
export type PendingPack = (typeof PENDING_PACKS)[number];
type AnyPack = PackName | PendingPack;

/** A pack the API offers (not one waiting for approval). */
export const isOffered = (pack: PackSummary): pack is PackSummary & { readonly name: PackName } => (PACKS as readonly string[]).includes(pack.name);

/**
 * The address a pack's problem gets: the one it wants, or, when the site has
 * that already, the same with -2, -3, ... The address is then taken.
 */
function freeSlug(taken: Set<string>, wanted: string): string {
  let slug = wanted.slice(0, 80).replace(/-+$/, "");
  for (let n = 2; taken.has(slug); n++) slug = `${wanted.slice(0, 74).replace(/-+$/, "")}-${n}`;
  taken.add(slug);
  return slug;
}

/**
 * The addresses a pack puts on a site that has no problem of its own yet,
 * waiting packs included: its lessons' slugs and its problems', as import()
 * gives them. An upload may not take any of them on a site that took the pack
 * in (the store refuses a slug a problem or lesson made another way has), so
 * scripts/content-launch-dupes.mjs checks the launch content against them.
 */
export function packAddresses(name: AnyPack): { readonly lessons: readonly string[]; readonly problems: readonly string[] } {
  const taken = new Set<string>();
  const free = (wanted: readonly string[]) => wanted.map((slug) => freeSlug(taken, slug));
  if (name === "cs-fundamentals") {
    const lessons = csLessons(CS_FUNDAMENTALS);
    return { lessons: lessons.map((l) => l.slug), problems: free(lessons.flatMap((l) => l.topic.questions.map((q) => slugOf(q.title)))) };
  }
  if (name === "aptitude-starter") return { lessons: [], problems: free(APTITUDE_STARTER.questions.map((q) => q.slug)) };
  if (name === "dsa-starter") return { lessons: [], problems: free(DSA_STARTER.problems.map((p) => p.slug)) };
  return { lessons: [], problems: free(SQL_STARTER.problems.map((p) => p.slug)) };
}

export interface PackSummary {
  readonly name: AnyPack;
  readonly title: string;
  readonly description: string;
  readonly lessons: number;
  readonly problems: number;
  readonly imported: boolean;
}

const TRACK: Record<AnyPack, { slug: string; title: string; description: string }> = {
  "cs-fundamentals": {
    slug: "cs-fundamentals",
    title: "CS fundamentals",
    description: "Operating systems, databases, networks, OOP, theory of computation and compilers: read each topic, then answer its questions.",
  },
  "dsa-starter": {
    slug: "dsa-starter",
    title: "DSA, the patterns interviews ask",
    description: "Prefix sums, two pointers, sliding windows, stacks, heaps, binary search, dynamic programming and graphs: 40 problems, each with a first hint and its brute-force and optimal approaches.",
  },
  "sql-starter": {
    slug: "sql-starter",
    title: "SQL, from SELECT to window functions",
    description: "Queries that run: filtering, joins, grouping, subqueries and window functions, each with its approaches.",
  },
  "aptitude-starter": {
    slug: "aptitude-starter",
    title: "Aptitude: quant, reasoning and verbal",
    description: "Percentages, time and work, speed, interest, ages, series, seating, syllogisms, reading and grammar: each question with a worked explanation and a shortcut.",
  },
};

/** The aptitude track's modules, one per section, in this order; a question goes in its section's (its first tag). */
const APTITUDE_MODULES: readonly [string, string][] = [
  ["aptitude-quant", "Quantitative aptitude"],
  ["aptitude-logical", "Logical reasoning"],
  ["aptitude-verbal", "Verbal ability"],
];

/** An aptitude question as the site stores it: one mark, no rubric, its address its id. */
export function aptitudeQuestion(q: AptitudePack["questions"][number]): Question {
  return { id: questionId(q.slug), maxScore: 1, rubric: [], ...q.question };
}

/** Headings in an answer go one level down, under the question's own. */
const demote = (markdown: string) => markdown.replace(/^(#{1,5}) /gm, "#$1 ");

export function csLessons(pack: CsPack) {
  return pack.subjects.flatMap((subject) =>
    subject.topics.map((topic) => ({
      subject,
      topic,
      slug: `cs-${topic.id}`.slice(0, 80),
      title: `${subject.name}: ${topic.name}`,
      body: [
        `# ${topic.name}`,
        "",
        ...topic.questions.flatMap((q) => [`## ${q.title}`, "", q.text, "", demote(q.answer), ""]),
      ].join("\n"),
      estMinutes: Math.min(120, Math.max(10, topic.questions.length * 8)),
    })),
  );
}

export function sqlQuestion(problem: SqlPack["problems"][number]): Question {
  return {
    id: questionId(`sql-${problem.slug}`),
    kind: "code",
    stem: problem.stem,
    maxScore: 10,
    rubric: [],
    language: "sql",
    languages: ["sql"],
    starter: "-- Write one query. The tables are made for each test.\nSELECT\n",
    tests: problem.tests,
    ...(problem.ordered ? {} : { checker: { kind: "unordered" as const } }),
    outputFormat: "One row to a line, columns separated by a tab, `NULL` for a null.",
  };
}

type DsaProblem = DsaPack["problems"][number];

export function dsaQuestion(problem: DsaProblem): Question {
  return {
    id: questionId(`dsa-${problem.slug}`),
    kind: "code",
    stem: problem.statement,
    maxScore: 10,
    rubric: [],
    language: "python",
    languages: ["python", "cpp", "java"],
    starter: "",
    inputFormat: problem.inputFormat,
    outputFormat: problem.outputFormat,
    constraints: problem.constraints,
    tests: problem.tests,
    ...(problem.timeMs === undefined ? {} : { limits: { timeMs: problem.timeMs } }),
  };
}

/**
 * Brute force, a better approach where the problem has one, then optimal, each
 * a tab; the optimal with a right program in Python.
 */
export function dsaEditorial(problem: DsaProblem, brute: string, better?: { readonly text: string; readonly time: string }): string {
  return [
    "## Brute force",
    brute,
    "",
    `Time: ${problem.bruteTime}. Too slow at the largest inputs.`,
    "",
    ...(better === undefined ? [] : ["## Better", better.text, "", `Time: ${better.time}.`, ""]),
    "## Optimal",
    problem.optimal,
    "",
    `Time: ${problem.optimalTime}.`,
    "",
    "```python",
    problem.reference.trim(),
    "```",
  ].join("\n");
}

/** The DSA track's modules, by pattern: every problem in exactly one. */
const DSA_MODULES: readonly [string, readonly string[]][] = [
  ["Arrays and prefix sums", ["range-sum-queries", "pairwise-product-sum", "range-bonus", "heaviest-square", "subarrays-summing-to-k", "total-pairwise-distance"]],
  ["Hashing and counting", ["pairs-with-target-sum", "pairs-with-difference", "frequent-value-score", "largest-pair-product"]],
  ["Sorting and greedy", ["closest-pair-gap", "make-equal-cost", "union-length", "rope-joining"]],
  ["Two pointers and sliding windows", ["best-k-window", "two-lists-budget", "nearest-to-zero-pair", "widest-container", "longest-window-under-budget", "distinct-in-windows", "small-product-windows", "trapped-rainwater"]],
  ["Binary search", ["slowest-eating-speed"]],
  ["Stacks and heaps", ["wait-for-warmer", "largest-rectangle-histogram", "sum-of-window-minimums", "running-median-sum"]],
  ["Dynamic programming", ["best-streak-sum", "circular-best-streak", "house-robber", "staircase-ways", "paint-houses", "grid-paths-with-blocks", "coin-change-ways", "knapsack-max-value"]],
  ["Divide and conquer, trees over values", ["count-inversions", "double-trouble-pairs", "increasing-triplets", "range-min-sum"]],
  ["Graphs", ["cheapest-route"]],
];

export class StarterPacks {
  readonly #practice: PracticeStore;
  readonly #prep: PrepStore;
  readonly #service: PrepService;

  /** Offer the packs still waiting for the owner's approval (PENDING_PACKS): tests only, never the server. */
  readonly #pending: boolean;

  constructor(options: { practice: PracticeStore; prep: PrepStore; service: PrepService; pending?: boolean }) {
    this.#practice = options.practice;
    this.#prep = options.prep;
    this.#service = options.service;
    this.#pending = options.pending === true;
  }

  async list(orgId: OrgId): Promise<readonly PackSummary[]> {
    const tracks = await this.#prep.tracks(practiceStaff(orgId));
    const has = (name: AnyPack) => tracks.some((t) => t.slug === TRACK[name].slug);
    const csCount = CS_FUNDAMENTALS.subjects.reduce((n, s) => n + s.topics.reduce((m, t) => m + t.questions.length, 0), 0);
    const offered: PackSummary[] = [
      { name: "sql-starter", ...pick(TRACK["sql-starter"]), lessons: 0, problems: SQL_STARTER.problems.length, imported: has("sql-starter") },
      { name: "dsa-starter", ...pick(TRACK["dsa-starter"]), lessons: 0, problems: DSA_STARTER.problems.length, imported: has("dsa-starter") },
    ];
    if (!this.#pending) return offered;
    return [
      ...offered,
      { name: "cs-fundamentals", ...pick(TRACK["cs-fundamentals"]), lessons: csLessons(CS_FUNDAMENTALS).length, problems: csCount, imported: has("cs-fundamentals") },
      { name: "aptitude-starter", ...pick(TRACK["aptitude-starter"]), lessons: 0, problems: APTITUDE_STARTER.questions.length, imported: has("aptitude-starter") },
    ];
  }

  /** Take a pack in. Refused if it is in already, or not offered yet; problems whose address is taken get the next free one. */
  async import(orgId: OrgId, name: AnyPack): Promise<{ readonly track: string; readonly lessons: number; readonly problems: number }> {
    const pack = (await this.list(orgId)).find((p) => p.name === name);
    if (pack === undefined) throw new PracticeError("not_found", "That pack is not offered yet");
    if (pack.imported) throw new PracticeError("slug_taken", "That pack is on this site already");
    const scope = practiceStaff(orgId);
    const taken = new Set((await this.#practice.problemKeys(scope)).map((p) => p.slug));
    let position = taken.size;
    const free = (wanted: string) => freeSlug(taken, wanted);
    const addProblem = async (p: { slug: string; title: string; question: Question; difficulty: "easy" | "medium" | "hard"; tags: readonly string[]; editorial: string; hint?: string }) =>
      (await this.#practice.addProblem(orgId, { ...p, slug: free(p.slug), fromBank: null, position: position++, published: true })).id;

    if (name === "cs-fundamentals") {
      const lessonIds = new Map((await this.#prep.lessonBriefs(scope)).map((l) => [l.slug, l.id]));
      const modules: { title: string; items: { lessonId?: string; problemId?: string }[] }[] = [];
      let lessons = 0;
      let problems = 0;
      for (const lesson of csLessons(CS_FUNDAMENTALS)) {
        let lessonId = lessonIds.get(lesson.slug);
        if (lessonId === undefined) {
          lessonId = (await this.#service.saveLesson(orgId, null, { slug: lesson.slug, title: lesson.title, body: lesson.body, videoUrl: "", estMinutes: lesson.estMinutes, published: true })).id;
          lessons++;
        }
        const items: { lessonId?: string; problemId?: string }[] = [{ lessonId }];
        for (const [i, q] of lesson.topic.questions.entries()) {
          const question: Question = {
            id: questionId(`${lesson.slug}-${i + 1}`),
            kind: "mcq",
            stem: q.text === "" ? q.title : `${q.title}\n\n${q.text}`,
            maxScore: 1,
            rubric: [],
            options: q.options,
            correctIndex: q.correct,
          };
          items.push({ problemId: await addProblem({ slug: slugOf(q.title), title: q.title.slice(0, 160), question, difficulty: q.difficulty, tags: [lesson.subject.name, lesson.topic.name], editorial: q.answer }) });
          problems++;
        }
        const module = modules.find((m) => m.title === lesson.subject.name);
        if (module === undefined) modules.push({ title: lesson.subject.name, items });
        else module.items.push(...items);
      }
      await this.#service.saveTrack(orgId, null, { ...TRACK[name], published: true, modules });
      return { track: TRACK[name].slug, lessons, problems };
    }

    if (name === "aptitude-starter") {
      const ids = new Map<string, string>();
      for (const q of APTITUDE_STARTER.questions) {
        ids.set(q.slug, await addProblem({ slug: q.slug, title: q.title, question: aptitudeQuestion(q), difficulty: q.difficulty, tags: q.tags, editorial: q.editorial }));
      }
      const modules = APTITUDE_MODULES.map(([section, title]) => ({
        title,
        items: APTITUDE_STARTER.questions.filter((q) => q.tags[0] === section).map((q) => ({ problemId: ids.get(q.slug)! })),
      })).filter((m) => m.items.length > 0);
      await this.#service.saveTrack(orgId, null, { ...TRACK[name], published: true, modules });
      return { track: TRACK[name].slug, lessons: 0, problems: ids.size };
    }

    if (name === "dsa-starter") {
      const ids = new Map<string, string>();
      for (const p of DSA_STARTER.problems) {
        const text = DSA_TEXT[p.slug]!;
        ids.set(p.slug, await addProblem({ slug: p.slug, title: p.title, question: dsaQuestion(p), difficulty: p.difficulty, tags: p.tags, editorial: dsaEditorial(p, text.brute, DSA_BETTER[p.slug]), hint: text.hint }));
      }
      const modules = DSA_MODULES.map(([title, slugs]) => ({ title, items: slugs.flatMap((s) => (ids.has(s) ? [{ problemId: ids.get(s)! }] : [])) }));
      await this.#service.saveTrack(orgId, null, { ...TRACK[name], published: true, modules });
      return { track: TRACK[name].slug, lessons: 0, problems: ids.size };
    }

    const groups: [string, readonly string[]][] = [
      ["Filtering", ["big-countries", "low-fat-and-recyclable"]],
      ["Joins and grouping", ["customers-who-never-order", "duplicate-emails", "managers-with-five-reports"]],
      ["Subqueries and window functions", ["second-highest-salary", "highest-paid-in-each-department", "rank-scores"]],
    ];
    const ids = new Map<string, string>();
    for (const p of SQL_STARTER.problems) {
      ids.set(p.slug, await addProblem({ slug: p.slug, title: p.title, question: sqlQuestion(p), difficulty: p.difficulty, tags: p.tags, editorial: p.editorial }));
    }
    const modules = groups.map(([title, slugs]) => ({ title, items: slugs.flatMap((s) => (ids.has(s) ? [{ problemId: ids.get(s)! }] : [])) }));
    await this.#service.saveTrack(orgId, null, { ...TRACK[name], published: true, modules });
    return { track: TRACK[name].slug, lessons: 0, problems: ids.size };
  }
}

const pick = (t: { title: string; description: string }) => ({ title: t.title, description: t.description });
