import type { Difference } from "./fuzz.js";

// Where we differ from the real server on purpose, or where it promises nothing itself. Everything else that differs is a fault.

/** An error without the part that says where in the server it was met. */
export const plainMessage = (m: string): string => m.replace(/^(Failed to optimize pipeline|Executor error during [^:]*(: \S+)?|Plan executor error during \w+) :: caused by :: /, "");

const failed = (o: { code?: number; ok?: unknown }): boolean => o.code !== undefined;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const alike = (v: any): string => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x) && x.constructor === Object ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x));

export const MADE_ON_PURPOSE: ((d: Difference) => boolean)[] = [
  // An expression with two faults: which of them is told first. Both servers refuse it.
  // The order of the fields an upsert takes from its filter.
  (d) => d.kind === "upsert" && alike(d.real.ok) === alike(d.ours.ok),
  (d) => (d.kind === "expression" || d.kind === "pipeline" || d.kind === "projection") && failed(d.real) && failed(d.ours),
];
