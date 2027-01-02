import { randomInt } from "node:crypto";
import type { DsaItem } from "./content/types.js";

/**
 * Another set of hidden tests from a problem's own generators (docs/learn/PROOF-BUILD.md, lane P3): the same plan, test
 * for test, with only each generator's seed changed. Every other argument (how many values, how large, which shape)
 * stays, so the tests are of the same kind; whether they came out as hard is checked after (contest-own-tests.ts).
 */

/** Seeds move by a multiple of this, so a generator that also chooses a shape by `seed % k` (k up to 10) keeps it. */
const STEP = 5040;
const STEPS = 200_000;

/**
 * Which argument a generator takes as its seed, read from its source; null when it cannot be told. The compact format
 * says it is the first (`A[0]`, COMPACT-PROBLEM.md); a longer one names it as it unpacks its line.
 */
export function seedArgument(src: string): number | null {
  const passed = seedPassed(src);
  if (passed === null) return null;
  const index = argumentOf(passed);
  if (index !== null) return index;
  const given = /^int\((\w+)\)$/.exec(passed)?.[1] ?? passed;
  if (!/^\w+$/.test(given)) return null;
  // `seed = int(args[1])`, alone or among others: `n, seed = int(args[0]), int(args[1])`.
  const assigned = assignment(src, given);
  if (assigned === null) return null;
  const { names, value } = assigned;
  const at = names.indexOf(given);
  if (names.length === 1) return argumentOf(value);
  const each = atOuterCommas(value).map((v) => argumentOf(v.trim()));
  if (each.length === names.length && each[at] != null) return each[at];
  // The whole line unpacked in order: `seed, n, q = map(int, args[:3])`, `n, seed = map(int, input().split())`.
  return /\b(?:map\(\s*int\b|int\(\w+\)\s+for\b|split\(\))/.test(value) && !/\[\s*[1-9]\d*\s*:/.test(value) ? at : null;
}

// The source is read a line at a time and each line once, so its cost is its length, whatever it holds.

const LINE_ENDS = /[\n\r\u2028\u2029]/;

/** What the first `Random(…)`, `default_rng(…)` or `seed(…)` that ends its statement is given; null when there is none. */
function seedPassed(src: string): string | null {
  for (const line of src.split(LINE_ENDS)) {
    const call = /\b(?:Random|default_rng|seed)\(/.exec(line);
    if (call === null) continue;
    // The first `)` after it with nothing but spaces, a `;` or a comment behind it.
    const close = /\)\s*(?:$|[;#])/g;
    close.lastIndex = call.index + call[0].length;
    const end = close.exec(line);
    if (end !== null) return line.slice(call.index + call[0].length, end.index).trim();
  }
  return null;
}

/** The first line that gives `given` a value, alone or among other names (the last may be a `*rest`): its names, and what stands after the `=`. */
function assignment(src: string, given: string): { readonly names: readonly string[]; readonly value: string } | null {
  for (const line of src.split(LINE_ENDS)) {
    const equals = line.indexOf("=");
    if (equals === -1) continue;
    const value = line.slice(equals + 1).trimStart();
    const names = line.slice(0, equals).split(",").map((n) => n.trim());
    if (value !== "" && names.includes(given) && names.every((n, i) => /^\w+$/.test(i > 0 && i === names.length - 1 ? n.replace(/^\*/, "") : n))) return { names, value };
  }
  return null;
}

/** `value` cut at its commas, but those with a closing bracket after them before any opening one: these are inside it. */
function atOuterCommas(value: string): string[] {
  const parts: string[] = [];
  let end = value.length;
  let inside = false;
  for (let i = value.length - 1; i >= 0; i--) {
    const c = value[i];
    if (c === ")" || c === "]") inside = true;
    else if (c === "(" || c === "[") inside = false;
    else if (c === "," && !inside) {
      parts.push(value.slice(i + 1, end));
      end = i;
    }
  }
  return [...parts, value.slice(0, end)].reverse();
}

/** `A[0]`, `int(args[2])`, `int(sys.stdin.readline().split()[0])`: the place in the line. */
function argumentOf(text: string): number | null {
  const m = /^(?:int\(\s*)?(?:[A-Za-z_]\w*|(?:sys\.)?(?:stdin\.)?\w+\(\)\.split\(\))\[(\d+)\]\s*\)?$/.exec(text);
  return m === null ? null : Number(m[1]);
}

export type Reseeded = { readonly item: DsaItem; readonly changed: number } | { readonly none: string };

/**
 * The item with every hidden generated test given another seed; or why it cannot be. Examples and written tests stay
 * word for word. `move`: how far a seed moves (a test gives its own).
 */
export function reseeded(item: DsaItem, move: () => number = () => randomInt(1, STEPS) * STEP): Reseeded {
  const generators = new Map((item.generators ?? []).map((g) => [g.name, g]));
  const parts = item.test_plan.filter((g) => g.hidden && g.gen !== undefined && (g.args ?? []).length > 0);
  if (parts.length === 0) return { none: "It has no test generator" };
  const seeds = new Map<string, number>();
  for (const part of parts) {
    const at = seedArgument(generators.get(part.gen!)?.src ?? "");
    if (at === null) return { none: "Its test generator does not say which argument is its seed" };
    if (part.args!.some((a) => !Number.isSafeInteger(a[at]) || (a[at] as number) < 0)) return { none: "Its test generator's seed is not a whole number in every test" };
    seeds.set(part.gen!, at);
  }
  let changed = 0;
  const plan = item.test_plan.map((g) => {
    if (!g.hidden || g.gen === undefined) return g;
    const at = seeds.get(g.gen);
    if (at === undefined) return g;
    return {
      ...g,
      args: g.args!.map((a) => {
        changed += 1;
        return a.map((v, i) => (i === at ? (v as number) + move() : v));
      }),
    };
  });
  return { item: { ...item, test_plan: plan }, changed };
}
