import { argumentLines, type Signature, type ValueType } from "@parikshaa/core";

/**
 * Small inputs to ask about (code-questions.ts), made from a problem's shown examples alone: a number, a letter or two
 * places changed, the shape kept. Never from a hidden test. The seed picks, so another seed gives other inputs.
 */

/** Numbers from a seed, the same each time (mulberry32 over a hash of the text). */
export function seeded(seed: string): () => number {
  let a = 2166136261;
  for (let i = 0; i < seed.length; i++) a = Math.imul(a ^ seed.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const shuffled = <T>(items: readonly T[], random: () => number): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
};
const pick = <T>(items: readonly T[], random: () => number): T => items[Math.floor(random() * items.length)]!;

/** An input longer than this, or of more lines, is not one to follow by hand. */
export const INPUT_MAX = 160;
export const INPUT_LINES = 8;
export const small = (input: string): boolean => input.trim() !== "" && input.length <= INPUT_MAX && input.trimEnd().split("\n").length <= INPUT_LINES;

/** At most `count` new inputs, none of them an example's; those of `asked` only where there are too few others, and last. */
export function inputsLike(samples: readonly string[], signature: Signature | undefined, count: number, seed: string, asked: ReadonlySet<string> = new Set()): readonly string[] {
  const random = seeded(`${seed}/inputs`);
  const from = samples.map((s) => s.replace(/\r\n?/g, "\n").trimEnd()).filter(small);
  if (from.length === 0) return [];
  const seen = new Set(from);
  const out: string[] = [];
  const again: string[] = [];
  for (let i = 0; i < count * 12 && out.length < count; i++) {
    const base = pick(from, random);
    const once = signature === undefined ? changedText(base, random) : changedArguments(base, signature, random);
    // One change is often too near the example to be a question of its own.
    const next = once === null ? null : signature === undefined ? (changedText(once, random) ?? once) : (changedArguments(once, signature, random) ?? once);
    if (next === null || seen.has(next) || !small(next)) continue;
    seen.add(next);
    (asked.has(next) ? again : out).push(next);
  }
  return [...out, ...again].slice(0, count);
}

const WHOLE = /^-?\d{1,9}$/;

/** A number as near, on the same side of zero. */
function near(n: number, random: () => number): number {
  const to = n + pick([-3, -2, -1, 1, 2, 3], random);
  return n > 0 ? Math.max(1, to) : n < 0 ? Math.min(-1, to) : Math.abs(to);
}

/** A list with one value changed for one between its smallest and largest, or two swapped; a list in order stays in order. */
function changedList(list: readonly number[], random: () => number): number[] {
  const next = [...list];
  const i = Math.floor(random() * list.length);
  const [low, high] = [Math.min(...list), Math.max(...list)];
  const rising = list.length > 2 && list.every((v, k) => k === 0 || list[k - 1]! <= v);
  if (random() < 0.4 && !rising && list.length > 1) {
    const j = Math.floor(random() * list.length);
    [next[i], next[j]] = [next[j]!, next[i]!];
  } else {
    const other = new Set(list).size === list.length && high - low >= list.length;
    let to = low + Math.floor(random() * (high - low + 1));
    for (let k = 0; other && k < 8 && list.includes(to); k++) to = low + Math.floor(random() * (high - low + 1));
    next[i] = low === high ? near(list[i]!, random) : to;
  }
  return rising ? next.sort((a, b) => a - b) : next;
}

/** A word with two letters swapped, or one written over another. */
function changedWord(word: string, random: () => number): string {
  const letters = [...word];
  const [i, j] = [Math.floor(random() * letters.length), Math.floor(random() * letters.length)];
  if (random() < 0.5) [letters[i], letters[j]] = [letters[j]!, letters[i]!];
  else letters[i] = letters[j]!;
  return letters.join("");
}

function changedText(input: string, random: () => number): string | null {
  const lines = input.split("\n").map((l) => l.trimEnd());
  const tokens = lines.map((l) => (l === "" ? [] : l.trim().split(/\s+/)));
  // A number that says how many come later stays: changed, the input would no longer be read as it is meant.
  const sizes = new Set<string>();
  tokens.forEach((t, i) => {
    sizes.add(String(t.length));
    sizes.add(String(tokens.length - 1 - i));
    if (t.length === 1 && !WHOLE.test(t[0]!)) sizes.add(String(t[0]!.length));
  });
  const single = tokens.filter((t) => t.length > 0).length === 1;
  const open = tokens.flatMap((t, i) => {
    if (t.length === 0) return [];
    const numbers = t.every((x) => WHOLE.test(x));
    if (single) return [i];
    if (i === 0 && numbers) return [];
    return t.length === 1 && numbers && sizes.has(t[0]!) ? [] : [i];
  });
  if (open.length === 0) return null;
  const at = pick(open, random);
  const row = tokens[at]!;
  let next: string[];
  if (row.every((x) => WHOLE.test(x))) {
    const numbers = row.map(Number);
    if (single || row.length === 1) {
      const k = Math.floor(random() * row.length);
      next = numbers.map((n, i) => String(i === k ? near(n, random) : n));
    } else next = changedList(numbers, random).map(String);
  } else {
    const words = row.flatMap((x, i) => (WHOLE.test(x) || x.length < 2 ? [] : [i]));
    if (words.length === 0) return null;
    const k = pick(words, random);
    next = row.map((x, i) => (i === k ? changedWord(x, random) : x));
  }
  return lines.map((l, i) => (i === at ? next.join(" ") : l)).join("\n");
}

function changedValue(value: unknown, type: ValueType, random: () => number): unknown {
  if (Array.isArray(value)) {
    if (value.length === 0) return value;
    if (type === "int[]" || type === "long[]") return changedList(value as number[], random);
    const k = Math.floor(random() * value.length);
    if (type === "double[]" || random() < 0.3) {
      const j = Math.floor(random() * value.length);
      return value.map((v: unknown, i) => (i === k ? value[j] : i === j ? value[k] : v));
    }
    return value.map((v: unknown, i) => (i === k ? changedValue(v, type.slice(0, -2) as ValueType, random) : v));
  }
  if (typeof value === "string") return value.length < 2 ? value : changedWord(value, random);
  if (typeof value === "boolean") return !value;
  return typeof value === "number" && Number.isInteger(value) && Math.abs(value) < 1e9 ? near(value, random) : value;
}

function changedArguments(input: string, signature: Signature, random: () => number): string | null {
  try {
    const values = argumentLines(input).map((line) => JSON.parse(line) as unknown);
    if (values.length !== signature.params.length) return null;
    const lengths = new Set(values.flatMap((v) => (Array.isArray(v) || typeof v === "string" ? [v.length] : [])));
    const open = signature.params.flatMap((_p, i) => (typeof values[i] === "number" && lengths.has(values[i]) ? [] : [i]));
    if (open.length === 0) return null;
    const at = pick(open, random);
    return values.map((v, i) => JSON.stringify(i === at ? changedValue(v, signature.params[i]!.type, random) : v)).join("\n");
  } catch {
    return null;
  }
}
