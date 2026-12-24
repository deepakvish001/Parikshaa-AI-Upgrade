import type { CoursePart, ProblemSummary } from "../practice/client.ts";

/**
 * Practice from 1 to the last: the course's code problems in the order the API numbers them (`no`; packages/api
 * course-problems.ts). Pure parts, for the Practice page and for a problem's previous and next (sequence.ts).
 */

export type CourseProblem = ProblemSummary & { readonly no: number };

/** Opened from that order: the address's `?order=course`. */
export const ORDER_PARAM = "order";
export const inCourseOrder = (search: string = typeof window === "undefined" ? "" : window.location.search): boolean => new URLSearchParams(search).get(ORDER_PARAM) === "course";
export const coursePath = (slug: string): string => `problems/${encodeURIComponent(slug)}?${ORDER_PARAM}=course`;

/** The numbered problems, 1 first; empty on a site without the course. */
export const courseProblems = (all: readonly ProblemSummary[]): readonly CourseProblem[] => all.filter((p): p is CourseProblem => p.no !== undefined).sort((a, b) => a.no - b.no);

/** A problem solved this far past every other one solved, and past the start, was met elsewhere. */
const APART = 10;

/**
 * Where to go on: the first unsolved one after the last solved, else the first unsolved of all; null when every one is
 * solved. One solved on its own far ahead (the problem of the day, a company's) is not where the learner was.
 */
export function continueAt(course: readonly CourseProblem[]): CourseProblem | null {
  let last = -1;
  let before = -1;
  course.forEach((p, i) => {
    if (p.status !== "solved") return;
    if (i - before <= APART) last = i;
    before = i;
  });
  return course.slice(last + 1).find((p) => p.status !== "solved") ?? course.find((p) => p.status !== "solved") ?? null;
}

export interface CourseSection {
  readonly part: CoursePart;
  /** The section is the first on the page of its stage: the stage's name goes above it. */
  readonly stage: string | null;
  readonly problems: readonly ProblemSummary[];
}

/** A page of the course's list under its modules, each stage named once, above its first module. */
export function sectionsOf(problems: readonly ProblemSummary[]): readonly CourseSection[] {
  const out: { part: CoursePart; stage: string | null; problems: ProblemSummary[] }[] = [];
  for (const p of problems) {
    if (p.part === undefined) continue;
    const last = out.at(-1);
    if (last !== undefined && last.part.index === p.part.index) last.problems.push(p);
    else out.push({ part: p.part, stage: last !== undefined && last.part.stage === p.part.stage ? null : p.part.stage, problems: [p] });
  }
  return out;
}
