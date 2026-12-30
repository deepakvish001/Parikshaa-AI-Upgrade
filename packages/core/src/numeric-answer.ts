import type { NumericQuestion } from "./domain.js";
import type { TextLanguage } from "./text-language.js";

/**
 * A number a learner types: how it is read, what counts as right, and the sentence that says its unit. Scoring
 * (scoring.ts), publishing and Learn's answer field all use these, so what the field says is what is judged.
 */

/** Digits in groups, as people write large numbers: 1,200 · 12,00,000 · 1 200 000. "1,5" is not one. */
const GROUPED = /^\d{1,3}(?:(?:,\d{2,3})*,\d{3}|(?:[ \u00a0\u2009\u202f]\d{3})+)(?!\d)/;
/** A sign of money or of "about" before the number. */
const BEFORE = /^(?:[₹$~≈=]|rs\.?(?=[\s\d]))\s*/i;

/** The number an answer says, null for none: `1200`, `1,200`, `₹1,200`, `1200 QPS` and `1.2e3` are all 1200. Words after it are not read, so `1.2 million` is 1.2. */
export function readNumber(answer: string): number | null {
  let text = answer.trim();
  while (BEFORE.test(text)) text = text.replace(BEFORE, "");
  const sign = /^[+-]/.exec(text)?.[0] ?? "";
  const rest = text.slice(sign.length).trimStart();
  const value = Number.parseFloat(sign + rest.replace(GROUPED, (digits) => digits.replace(/\D/g, "")));
  return Number.isFinite(value) ? value : null;
}

/** Without the dust of binary fractions: 1.1 - 1 is 0.1. */
const plain = (n: number): number => Number(n.toPrecision(12));

/** The right number and the ends of what is accepted, both ends included. */
export interface RightNumber {
  readonly value: number;
  readonly from: number;
  readonly to: number;
}
export const rightNumber = ({ expected, tolerance }: Pick<NumericQuestion, "expected" | "tolerance">): RightNumber => ({ value: expected, from: plain(expected - tolerance), to: plain(expected + tolerance) });

/** Whether a typed answer is right: within the tolerance, its two ends included. */
export function acceptsNumber(question: Pick<NumericQuestion, "expected" | "tolerance">, answer: string): boolean {
  const value = readNumber(answer);
  if (value === null) return false;
  const { from, to } = rightNumber(question);
  return Math.abs(value - question.expected) <= question.tolerance || (value >= from && value <= to);
}

const UNIT_LINES: Readonly<Record<TextLanguage, readonly [before: string, after: string]>> = { en: ["Give the answer in ", "."], "hi-Latn": ["Jawab ", " me do."] };

/** The sentence publishing puts at the end of a number question's statement. */
export const unitLine = (lang: TextLanguage, unit: string): string => UNIT_LINES[lang].join(unit);

/** The unit a statement's last sentence asks for (`unitLine`, in either language); null when it names none. */
export function unitOf(stem: string): string | null {
  const last = stem.trimEnd().split(/\n\s*\n/).at(-1)!.trim();
  for (const [before, after] of Object.values(UNIT_LINES)) {
    if (last.startsWith(before) && last.endsWith(after) && last.length > before.length + after.length && !last.includes("\n")) return last.slice(before.length, -after.length);
  }
  return null;
}
