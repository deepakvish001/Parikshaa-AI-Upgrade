import { PROCTORING_PRESETS } from "./contest.js";
import type { AiRule, Exam, ProctoringPolicy, Question, TestLevel } from "./domain.js";

/**
 * How strictly a company's test is watched, by name (docs/HIRE-V2.md §10 M4, F20; docs/hire/lanes/L5.md; tracker row 194), and whether a
 * candidate may use AI on a question (M3).
 *
 * A job's round chooses a level; the exam it sends stays as it was written, so one exam may be sent at two levels by
 * two jobs. The two stricter levels are the proctored contest's own presets (contest.ts), and are watched by its code.
 */

export const TEST_LEVELS = ["secure", "strict", "maximum"] as const satisfies readonly TestLevel[];
export const AI_RULES = ["off", "limited", "allowed"] as const satisfies readonly AiRule[];

/**
 * - secure: photo and ID, a webcam photo a minute, the whole screen shared (nothing of it kept), sound heard.
 * - strict: and full screen, pastes from outside refused, keys blocked, the face checked on the device, pictures of the
 *   screen, one device.
 * - maximum: photos twice as often, one screen only, submitted at the fifth exit from full screen, a phone on the desk.
 */
export const TEST_LEVEL_POLICIES: Readonly<Record<TestLevel, ProctoringPolicy>> = {
  secure: { identity: true, snapshotEverySeconds: 60, browserEvents: true, screenShare: true, audio: true },
  strict: PROCTORING_PRESETS.strict,
  maximum: PROCTORING_PRESETS.maximum,
};

/** A level by its name, or null for anything else. */
export const testLevelOf = (value: unknown): TestLevel | null => TEST_LEVELS.find((l) => l === value) ?? null;
export const aiRuleNamed = (value: unknown): AiRule | null => AI_RULES.find((r) => r === value) ?? null;

/** The levels watched as a proctored contest is: one device, a beat, the server's own observations. */
export const watchedAsContest = (level: TestLevel | null | undefined): boolean => level === "strict" || level === "maximum";

/**
 * Whether AI may be used on a question: what the question says; else, in a job's round, "limited" where it offers the
 * assistant on the page, or what the round says. Null where nobody has said. `round` undefined: not a job's test.
 */
export const questionAiRule = (question: Pick<Question, "aiRule"> & { readonly aiAssist?: boolean }, round?: AiRule | null): AiRule | null =>
  question.aiRule ?? (round === undefined ? null : question.aiAssist === true ? "limited" : round);

/** An exam as one attempt sits it: with what its round asks laid over it. The stored exam is never changed. */
export function underRound(exam: Exam, round: NonNullable<Exam["policy"]["round"]>): Exam {
  return { ...exam, policy: { ...exam.policy, ...(round.level === null ? {} : { proctoring: round.policy ?? TEST_LEVEL_POLICIES[round.level] }), round } };
}
