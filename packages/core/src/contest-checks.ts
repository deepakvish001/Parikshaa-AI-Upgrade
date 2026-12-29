import type { CodeQuestion } from "./domain.js";
import { shuffledOrder } from "./contest-mcq.js";

/**
 * A proctored contest's own checks (docs/learn/PROOF-BUILD.md, lane P3), each a switch of its own in the wizard and off
 * unless staff turn it on:
 *
 * - `order`: each candidate sees the problems, and each problem's examples, in an order of their own.
 * - `watermark`: a faint code on the contest's page, the candidate's own, by which staff find whose page a photo shows.
 * - `hiddenNumbers`: a problem that has a generator is judged on hidden tests that differ between candidates, of the
 *   same kind and size, made and checked before the lobby opens.
 * - `codeQuestions`: after finishing, two short questions about the candidate's own accepted code.
 *
 * None of them changes what anything is worth: a problem keeps its letter and its points for everyone, the judge runs the
 * tests in one order, and the board is computed as before. What they find is for a reviewer to read; nothing here opens
 * a case or changes a score.
 */
export interface ContestChecks {
  readonly order: boolean;
  readonly watermark: boolean;
  readonly hiddenNumbers: boolean;
  readonly codeQuestions: boolean;
}

export const CONTEST_CHECK_IDS = ["order", "watermark", "hiddenNumbers", "codeQuestions"] as const satisfies readonly (keyof ContestChecks)[];
export type ContestCheckId = (typeof CONTEST_CHECK_IDS)[number];

export const NO_CONTEST_CHECKS: ContestChecks = { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false };

/** The checks as a row or a request holds them: what it does not say is off. */
export function contestChecksOf(raw: unknown): ContestChecks {
  const given = (typeof raw === "object" && raw !== null ? raw : {}) as Readonly<Record<string, unknown>>;
  return { order: given["order"] === true, watermark: given["watermark"] === true, hiddenNumbers: given["hiddenNumbers"] === true, codeQuestions: given["codeQuestions"] === true };
}

export const anyContestCheck = (checks: ContestChecks | undefined): boolean => checks !== undefined && CONTEST_CHECK_IDS.some((id) => checks[id]);

// --- an order of one's own ---------------------------------------------------------------------------------------------

/** Items in the order their attempt sees them: the same on every load. */
export const ownOrder = <T>(seed: string, items: readonly T[]): T[] => shuffledOrder(seed, items.length).map((i) => items[i]!);

/** Words that name an example by its place, in English or Hinglish: moved, they would point at another one. */
const NAMES_AN_EXAMPLE = [
  /\b(?:samples?|examples?|tests?|cases?|udaharan)\s*(?:cases?|tests?|input|output)?\s*(?:no\.?|number|#)?\s*(?:\d|one\b|two\b|three\b|four\b)/i,
  /\b(?:first|second|third|fourth|1st|2nd|3rd|4th|last|previous|next|above|earlier|pehl[aei]|doosr[aei]|dusr[aei]|teesr[aei]|chauth[aei]|pichhl[aei]|aakhri|upar\s+(?:wala|wale|ka|ke))\s+(?:samples?|examples?|tests?|cases?|udaharan)\b/i,
];

/** Whether a problem's examples may be shown in another order: none of its text names one by its place. */
export const examplesMayMove = (texts: readonly (string | null | undefined)[]): boolean => !texts.some((t) => t != null && NAMES_AN_EXAMPLE.some((re) => re.test(t)));

/** Every text of a question that a candidate reads and that could name an example. */
export const textsAroundExamples = (question: CodeQuestion, samples: readonly { readonly explanation?: string }[]): readonly (string | undefined)[] => [
  question.stem,
  question.inputFormat,
  question.outputFormat,
  question.constraints,
  ...samples.map((s) => s.explanation),
];

/**
 * A test's number as its candidate counts them, from the judge's (1-based): the examples come first in both, in the
 * candidate's order; every hidden test keeps its number. `order`: for each place on the candidate's page, the example's
 * place in the problem.
 */
export function ownTestNumber(order: readonly number[] | undefined, judgeNumber: number): number {
  if (order === undefined) return judgeNumber;
  const at = order.indexOf(judgeNumber - 1);
  return at < 0 ? judgeNumber : at + 1;
}

/** Whether `order` is each of 0..n-1 once. */
export const isOrder = (order: readonly number[], n: number): boolean => order.length === n && new Set(order).size === n && order.every((i) => Number.isInteger(i) && i >= 0 && i < n);

// --- the page's code ------------------------------------------------------------------------------------------------------

/** Letters and digits that stay apart in a blurred photo: no 0 O, 1 I L, 2 Z, 5 S, 8 B. */
export const MARK_ALPHABET = "ACDEFGHJKMNPQRTUVWXY34679";
export const MARK_LENGTH = 6;

/** A code as people read it: two groups of three. */
export const showMark = (mark: string): string => `${mark.slice(0, 3)}-${mark.slice(3)}`;

/** What a person typed from a photo, as a code: capitals, no spaces or dashes; null when it is not six characters. */
export function readMark(typed: string): string | null {
  const text = typed.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (text.length !== MARK_LENGTH) return null;
  return text;
}

/** A code read wrong by at most this many characters is offered as close, for a person to compare; never as found. */
export const MARK_CLOSE = 2;

/** How many of a code's characters differ. */
export const markDistance = (a: string, b: string): number => [...a].filter((c, i) => c !== b[i]).length + Math.abs(a.length - b.length);

// --- hidden tests of the same weight for everyone ---------------------------------------------------------------------------

/** A set of tests as {@link unlike} compares it. */
export interface MadeTest {
  readonly id: string;
  readonly hidden: boolean;
  readonly input: string;
  readonly expected: string;
}

/** Inputs under this many characters are too small for their size to make a problem harder. */
const SMALL = 2_000;
/** A large input may be this much shorter or longer than the one it stands for. */
const SIZE_BAND = 0.25;
/** The set as a whole. */
const TOTAL_BAND = 0.1;

const within = (value: number, base: number, band: number) => value >= base * (1 - band) && value <= base * (1 + band);
const linesIn = (text: string) => {
  let n = 1;
  for (let i = text.indexOf("\n"); i !== -1; i = text.indexOf("\n", i + 1)) n += 1;
  return n;
};

/**
 * Why a set of tests is not as hard as the problem's own; null when it is as far as its shape tells (the time the
 * reference solutions take is measured apart, {@link timesAlike}). The same tests by id and place; the examples and every
 * written test word for word; a large input about as long, in characters and lines; and answers about as varied, so no
 * set is one where a constant passes more.
 */
export function unlike(base: readonly MadeTest[], made: readonly MadeTest[]): string | null {
  if (base.length !== made.length) return `it has ${made.length} tests, the problem ${base.length}`;
  let changed = 0;
  for (const [i, b] of base.entries()) {
    const m = made[i]!;
    if (m.id !== b.id || m.hidden !== b.hidden) return `test ${i + 1} is ${m.id}, the problem's is ${b.id}`;
    if (!b.hidden && (m.input !== b.input || m.expected !== b.expected)) return `the example ${b.id} differs`;
    if (m.input !== b.input) changed += 1;
    if (b.input.length < SMALL && m.input.length < SMALL) continue;
    if (!within(m.input.length, b.input.length, SIZE_BAND) || !within(linesIn(m.input), linesIn(b.input), SIZE_BAND)) return `test ${b.id} is not about as long`;
  }
  const hidden = base.filter((t) => t.hidden).length;
  if (changed < Math.min(3, hidden) || changed === 0) return "its hidden tests hardly differ";
  const total = (tests: readonly MadeTest[]) => tests.reduce((n, t) => n + t.input.length, 0);
  if (total(base) >= SMALL && !within(total(made), total(base), TOTAL_BAND)) return "its inputs together are not about as long";
  const answers = (tests: readonly MadeTest[]) => new Set(tests.filter((t) => t.hidden).map((t) => t.expected.trim())).size;
  if (answers(made) < answers(base) * 0.75) return "its answers vary less";
  return null;
}

/** Whether a program's slowest test took about as long on both sets: within a third, or within 150 ms where both are quick. */
export const timesAlike = (baseMs: number, madeMs: number): boolean => Math.abs(madeMs - baseMs) <= Math.max(150, baseMs / 3);
