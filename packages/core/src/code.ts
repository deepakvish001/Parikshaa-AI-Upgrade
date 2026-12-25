import type { CodeChecker, CodeLimits, CodeQuestion, CodeTest } from "./domain.js";
import { functionChecker, programFor, RESULT_MARKER, starterFor } from "./signature.js";

/**
 * Code answers (ROADMAP §4).
 *
 * The languages the runner can build, which a question may offer. The runner
 * keeps its own copy of this list — it is deliberately a separate, small
 * package with no dependency on this one — and a test in the API checks the two
 * agree.
 */
export const CODE_LANGUAGES = ["python", "javascript", "c", "cpp", "java", "sql", "bash"] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

/**
 * The languages a function question is written in: every one but SQL, whose
 * answer is a query over tables, not a function called on values, and Bash. A question
 * that offers SQL gives each test's tables as its input.
 */
export const FUNCTION_LANGUAGES = ["python", "javascript", "c", "cpp", "java"] as const satisfies readonly CodeLanguage[];

/**
 * What a candidate submits for a code question: the source, and which of the
 * question's languages it is in. Stored in the ledger as JSON in the answer
 * string, so the chain's shape does not change.
 */
export interface CodeAnswer {
  readonly language: string;
  readonly source: string;
}

export const encodeCodeAnswer = (answer: CodeAnswer): string =>
  JSON.stringify({ language: answer.language, source: answer.source });

/**
 * Read a code answer. An answer that is not the JSON above — one written before
 * candidates could choose a language — is the source itself, in the question's
 * default language.
 */
export function decodeCodeAnswer(answer: string, question: CodeQuestion): CodeAnswer {
  try {
    const parsed: unknown = JSON.parse(answer);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof (parsed as { language?: unknown }).language === "string" &&
      typeof (parsed as { source?: unknown }).source === "string"
    ) {
      return parsed as CodeAnswer;
    }
  } catch {
    // Not JSON: plain source.
  }
  return { language: question.language, source: answer };
}

/** The languages a candidate may answer this question in. */
export const languagesOf = (question: CodeQuestion): readonly string[] =>
  question.languages !== undefined && question.languages.length > 0 ? question.languages : [question.language];

/**
 * The tests shown as examples and run by Run: the visible ones, from the row
 * whether the question keeps its tests inline or in storage (`storedTests`).
 */
export const sampleTests = (question: CodeQuestion): readonly CodeTest[] => question.storedTests?.samples ?? (question.tests ?? []).filter((t) => !t.hidden);

/**
 * The limits a program in `language` runs with (plan P35g): that language's own time per test when the question gives
 * one (`timeMsByLanguage`, a content item's `limits.time_ms`), else `timeMs`; the memory as given. Only what is set:
 * the runner's defaults hold for the rest. From a question or from its limits; the judge's request for the practice
 * and exam paths, and the time limit Learn shows for the language chosen (P35u).
 */
export function limitsFor(source: CodeQuestion | CodeLimits | undefined, language: string): Pick<CodeLimits, "timeMs" | "memoryMb"> {
  const limits = source !== undefined && "kind" in source ? source.limits : source;
  if (limits === undefined) return {};
  const byLanguage = limits.timeMsByLanguage;
  const own = byLanguage !== undefined && Object.hasOwn(byLanguage, language) ? byLanguage[language] : undefined;
  const timeMs = typeof own === "number" ? own : limits.timeMs;
  return { ...(timeMs === undefined ? {} : { timeMs }), ...(limits.memoryMb === undefined ? {} : { memoryMb: limits.memoryMb }) };
}

/** Whether a code question has tests to judge by, inline or in storage. */
export const hasTests = (question: CodeQuestion): boolean => (question.tests ?? []).length > 0 || (question.storedTests?.count ?? 0) > 0;

/** Marks for a set of passed tests: the question's marks, shared by weight, to two decimals. */
export function scoreTests(question: CodeQuestion, passedIds: ReadonlySet<string>): number {
  const tests: readonly CodeTest[] = question.tests ?? [];
  const total = tests.reduce((sum, t) => sum + t.weight, 0);
  if (total === 0) return 0;
  const earned = tests.filter((t) => passedIds.has(t.id)).reduce((sum, t) => sum + t.weight, 0);
  return Math.round((question.maxScore * earned * 100) / total) / 100;
}

/** The code a candidate starts from in a language: written from the signature for a function question. */
export function starterOf(question: CodeQuestion, language: string): string | null {
  if (question.signature !== undefined) return starterFor(question.signature, language);
  return question.starters?.[language] ?? question.starter ?? null;
}

/** The runner's checker, as the runner's request spells it. */
export type RunnerChecker = CodeChecker | ReturnType<typeof functionChecker>;

/**
 * What the runner is given for an answer: the program to build, and how to
 * judge it. A function question's program is the candidate's function inside
 * the generated one that calls it.
 */
export function runnable(
  question: CodeQuestion,
  answer: CodeAnswer,
): { readonly source: string; readonly checker: RunnerChecker; readonly resultMarker?: string } {
  if (question.signature === undefined) {
    return { source: answer.source, checker: question.checker ?? { kind: "exact" } };
  }
  return {
    source: programFor(question.signature, answer.language, answer.source),
    checker: question.checker?.kind === "custom" ? question.checker : functionChecker(question.signature),
    resultMarker: RESULT_MARKER,
  };
}
