import type { CourseCard, CoverTone, SheetCard } from "@parikshaa/core/browser";
import type { Tone } from "./screens.ts";

/** What a course or a plan looks like on its card and at the top of its page: one of our 3D drawings (`/art/`) on a colour. */
export interface Look {
  readonly picture: string;
  readonly tone: Tone;
}

type Card = Pick<CourseCard | SheetCard, "slug" | "group" | "codeLang"> & { readonly tone?: CoverTone };

const look = (picture: string, tone: Tone): Look => ({ picture, tone });

/** The mock's pairs (docs/learn/mock-v7: `CO`, `PA`), by the built-in catalog's slugs. A course and a sheet of one slug share theirs. */
const BY_SLUG: Readonly<Record<string, Look>> = {
  "track-cpp": look("rocket", "navy"),
  "track-java": look("rocket", "pink"),
  "dsa-cpp": look("dsa-cpp", "sky"),
  "dsa-java": look("dsa-java", "red"),
  "cp-cpp": look("cp", "violet"),
  "cp-java": look("icpc", "gold"),
  "interview-classics": look("bag", "pink"),
  sql: look("dbms", "blue"),
  "maths-for-cp": look("math", "violet"),
  "learn-numpy": look("numpy", "sky"),
  "learn-pandas": look("pandas", "pink"),
  concurrency: look("threads", "red"),
  "learn-shell": look("first", "green"),
  // Machine Learning and AI, part by part.
  "ml-m0": look("numpy", "sky"),
  "ml-m1": look("vectors", "violet"),
  "ml-m2": look("slope", "gold"),
  "ml-m3": look("dice", "red"),
  "ml-m4": look("gauge", "green"),
  "ml-m5": look("fit", "blue"),
  "ml-m6": look("tree", "teal"),
  "ml-m7": look("neurons", "violet"),
  "ml-m8": look("tuning", "orange"),
  "ml-m9": look("camera", "sky"),
  "ml-m10": look("strings", "pink"),
  "ml-m11": look("attention", "violet"),
  "ml-m12": look("server", "blue"),
  "ml-m13": look("noise", "teal"),
  "ml-m14": look("summit", "gold"),
  "dsa-cp": look("patterns", "green"),
  "interview-75": look("p75", "green"),
  "interview-150": look("p150", "blue"),
  "interview-patterns": look("patterns", "sky"),
  "interview-30-days": look("cal30", "red"),
  "every-pattern-100": look("every", "violet"),
  "design-30": look("design", "pink"),
  "first-50": look("b-50", "blue"),
  "arrays-and-strings-40": look("arrays", "green"),
  "recursion-and-backtracking-40": look("recur", "sky"),
  "pandas-15": look("pandas", "pink"),
  "numpy-20": look("numpy", "blue"),
  "shell-20": look("first", "green"),
  "concurrency-20": look("threads", "red"),
  "30-days-of-dsa": look("cal30", "red"),
  "30-days-of-javascript": look("js", "gold"),
  "30-days-of-python": look("python", "blue"),
  "30-days-of-java": look("java", "red"),
  "30-days-of-cpp-stl": look("cpp", "navy"),
  "30-days-of-pandas": look("pandas", "pink"),
  "two-pointers-and-sliding-window-40": look("window", "gold"),
  "hashing-and-prefix-sums-40": look("hash", "red"),
  "binary-search-42": look("search", "sky"),
  "strings-40": look("strings", "pink"),
  "linked-lists-stacks-queues-50": look("lists", "green"),
  "greedy-heaps-intervals-50": look("greedy", "gold"),
  "bits-and-maths-40": look("bits", "navy"),
  "trees-50": look("tree", "green"),
  "graphs-50": look("graph", "violet"),
  "graphs-advanced-40": look("route", "sky"),
  "dp-50": look("dp", "gold"),
  "dp-advanced-50": look("stack", "teal"),
  "range-queries-40": look("range", "sky"),
  "number-theory-and-counting-40": look("math", "violet"),
  "c-pointers-and-memory-30": look("c", "blue"),
  "sql-50": look("sql", "blue"),
  "sql-advanced-50": look("dbms", "navy"),
  "contest-ladder-1200-1600": look("l1", "green"),
  "contest-ladder-1600-1900": look("l2", "sky"),
  "contest-ladder-1900-2200": look("l3", "violet"),
  "contest-ladder-2200-2500": look("l4", "gold"),
};
/** A core subject by what its slug says: the staff name these courses themselves. */
const BY_SUBJECT: readonly (readonly [RegExp, Look])[] = [
  [/dbms|database/, look("dbms", "blue")],
  [/network|^cn\b/, look("cn", "teal")],
  [/operating|^os\b/, look("os", "green")],
  [/\boop\b|design/, look("design", "orange")],
];
const BY_LANG: Readonly<Record<string, Look>> = {
  c: look("c", "navy"),
  cpp: look("cpp", "blue"),
  java: look("java", "red"),
  python: look("python", "gold"),
  javascript: look("js", "gold"),
};
const BY_GROUP: Readonly<Record<string, Look>> = {
  track: look("rocket", "blue"),
  dsa: look("tree", "green"),
  cp: look("icpc", "red"),
  sql: look("sql", "gold"),
  maths: look("math", "violet"),
  data: look("numpy", "sky"),
  systems: look("gear", "slate"),
  ml: look("neurons", "violet"),
  sheet: look("patterns", "green"),
  "plan-interview": look("bag", "orange"),
  "plan-intro": look("first", "green"),
  "plan-30-days": look("cal30", "red"),
  "plan-topic": look("patterns", "slate"),
  "plan-sql": look("sql", "gold"),
  "plan-contest": look("l1", "green"),
};

/**
 * A stage of Web Problems, by what its title names, in either language: its number (`web-w6`) changes when stages are put
 * in another order.
 */
const BY_STAGE: readonly (readonly [RegExp, Look])[] = [
  [/internet/i, look("cn", "teal")],
  [/html/i, look("code", "blue")],
  [/css/i, look("patterns", "pink")],
  [/\bdom\b/i, look("js", "gold")],
  [/component/i, look("design", "orange")],
  [/typescript/i, look("strings", "sky")],
  [/react/i, look("graph", "violet")],
  [/node/i, look("first", "green")],
  [/express/i, look("server", "blue")],
  [/mongo/i, look("dbms", "teal")],
  [/next/i, look("rocket", "navy")],
  [/login/i, look("lock", "gold")],
  [/bug/i, look("search", "red")],
];
export const webStageLook = (title: string): Look => BY_STAGE.find(([words]) => words.test(title))?.[1] ?? look("window", "teal");

/** The stages of FDE Problems in order, F0 to F13: their order is the course's own. */
const FDE_STAGES: readonly Look[] = [
  look("chat", "orange"),
  look("books", "gold"),
  look("sql", "blue"),
  look("route", "sky"),
  look("loop", "green"),
  look("server", "violet"),
  look("sahayak", "teal"),
  look("search", "gold"),
  look("gear", "slate"),
  look("gauge", "green"),
  look("lock", "navy"),
  look("fit", "red"),
  look("target", "pink"),
  look("bag", "orange"),
];
export const fdeStageLook = (id: string): Look => FDE_STAGES[Number(id.slice(1))] ?? look("bag", "orange");

/** The stages of LLD Problems in order, D0 to D10: objects, how classes relate, clean design, SOLID, the patterns, threads, whole systems, the interview. */
const LLD_STAGES: readonly Look[] = [
  look("window", "blue"),
  look("graph", "teal"),
  look("tuning", "green"),
  look("patterns", "gold"),
  look("first", "orange"),
  look("tree", "violet"),
  look("loop", "pink"),
  look("gear", "slate"),
  look("threads", "red"),
  look("design", "navy"),
  look("target", "sky"),
];
export const lldStageLook = (id: string): Look => LLD_STAGES[Number(id.slice(1))] ?? look("design", "navy");

/** The stages of HLD Problems in order, H0 to H10: scope, numbers, building blocks, data, cache, queues, staying right, failure, the simulator, case studies, the interview. */
const HLD_STAGES: readonly Look[] = [
  look("chat", "orange"),
  look("math", "violet"),
  look("cn", "teal"),
  look("dbms", "blue"),
  look("gauge", "green"),
  look("route", "sky"),
  look("lock", "gold"),
  look("gear", "red"),
  look("tuning", "slate"),
  look("design", "navy"),
  look("target", "pink"),
];
export const hldStageLook = (id: string): Look => HLD_STAGES[Number(id.slice(1))] ?? look("design", "gold");

/** The colour the staff gave a card (console, Catalog), for one of their own. */
const BY_TONE: Readonly<Record<CoverTone, Tone>> = { pen: "blue", teal: "teal", coin: "gold", ai: "violet" };

/** A card's look: its own, else its subject's, else its language's, else its group's, else a book in the colour the staff gave it. */
export const lookOf = ({ slug, codeLang, group, tone = "ai" }: Card): Look => BY_SLUG[slug] ?? BY_SUBJECT.find(([words]) => words.test(slug))?.[1] ?? BY_LANG[codeLang ?? ""] ?? BY_GROUP[group] ?? look("book", BY_TONE[tone]);

/**
 * A card's line without the count it opens with ("460 problems: classes, …" → "Classes, …"): the real count, of what is
 * published, stands under it.
 */
export function lineOf(subtitle: string): string {
  const rest = /^[\d,]+ \w+: (.+)$/su.exec(subtitle)?.[1];
  return rest === undefined ? subtitle : rest.charAt(0).toUpperCase() + rest.slice(1);
}

/** The path of Machine Learning and AI: a course a part, each of a track of its own (`ml-m0` first), in the catalog's group `ml`. */
export const ML_PATH = { group: "ml", title: "Machine Learning and AI", parts: 15 } as const;

/** Which part of the path a course is, from 1; null for any other course. */
export function mlPart(slug: string): number | null {
  const n = /^ml-m(\d{1,2})$/.exec(slug)?.[1];
  return n === undefined || Number(n) >= ML_PATH.parts ? null : Number(n) + 1;
}

/** A part of the courses, as the Courses page lists them. */
export interface CoursePart {
  readonly id: "language" | "zero" | "dsa" | "cp" | "ml" | "more";
  readonly title: string;
  readonly about: string;
  readonly has: (card: CourseCard) => boolean;
}

/** The parts, in order: a course stands in the first that has it, so one of a group the staff made is under the last. */
export const COURSE_PARTS: readonly CoursePart[] = [
  { id: "language", title: "Learn a language", about: "From your first line of code, by solving", has: (c) => c.group === "lang" && c.from === null },
  { id: "zero", title: "From zero, with lessons", about: "Read a lesson, then solve its problems. Stop after the language, or go all the way", has: (c) => c.group === "lang" || c.group === "track" },
  { id: "dsa", title: "DSA", about: "Arrays to graphs and DP, and what interviews ask", has: (c) => c.group === "dsa" },
  { id: "cp", title: "Competitive programming", about: "From a first contest to ICPC regionals and beyond", has: (c) => c.group === "cp" },
  { id: "ml", title: ML_PATH.title, about: "One path, in order: from your first array to turning research papers into code", has: (c) => c.group === ML_PATH.group },
  { id: "more", title: "More subjects", about: "One at a time, when you need it", has: () => true },
];

/** The courses by part, each part's in the catalog's order; a part with none is left out. */
export function partsOf(courses: readonly CourseCard[]): readonly { readonly part: CoursePart; readonly cards: readonly CourseCard[] }[] {
  const first = (card: CourseCard) => COURSE_PARTS.find((p) => p.has(card));
  return COURSE_PARTS.map((part) => ({ part, cards: courses.filter((c) => first(c) === part) })).filter((p) => p.cards.length > 0);
}
