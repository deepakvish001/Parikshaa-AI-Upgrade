import { familyOf, type ProblemFamily } from "@parikshaa/core/browser";
import type { CoursePart, ProblemSummary } from "../practice/client.ts";

/**
 * Practice from 1 to the last: the course's code problems in the order the API numbers them (`no`; packages/api
 * course-problems.ts). Pure parts, for the Practice page and for a problem's previous and next (sequence.ts).
 */

export type CourseProblem = ProblemSummary & { readonly no: number };

/** Opened from that order: the address's `?order=course`; from ML, Web, FDE, LLD or HLD Problems' own, `?order=ml`, `?order=web`, `?order=fde`, `?order=lld`, `?order=hld`. */
export const ORDER_PARAM = "order";
const ORDERS: Readonly<Record<string, ProblemFamily>> = { course: "dsa", ml: "ml", web: "web", fde: "fde", lld: "lld", hld: "hld" };
/** Whose order a problem was opened from; null when from none. */
export const orderFamily = (search: string = typeof window === "undefined" ? "" : window.location.search): ProblemFamily | null => ORDERS[new URLSearchParams(search).get(ORDER_PARAM) ?? ""] ?? null;
/** That part of an address, for a problem met in its page's order. */
export const orderQuery = (slug: string): string => {
  const family = familyOf(slug);
  return `${ORDER_PARAM}=${family === "dsa" ? "course" : family}`;
};
/** The order's own way to a problem. */
export const coursePath = (slug: string): string => `problems/${encodeURIComponent(slug)}?${orderQuery(slug)}`;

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
