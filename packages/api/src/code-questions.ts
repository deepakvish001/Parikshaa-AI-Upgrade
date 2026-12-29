import type { CodeAnswerGiven, CodeQuestion, ShownCodeQuestion } from "@parikshaa/core";
import { asksAbout, isWebQuestion } from "@parikshaa/core";

/**
 * The question engine: questions on somebody's own accepted code, made and answered by running that code on the judge
 * (docs/learn/PROOF-BUILD.md, P2; contests ask through it too, P3).
 *
 *   const made = await engine.make({ question, language, source, count: 2, seed });   // [] when no fair one was found
 *   keep `made` on the server; send `made.map(shownQuestion)` to the browser;
 *   answerRight(made[i], given) once the learner has answered.
 *
 * The code is hostile: it runs on the sandboxed runner alone, through its queue, behind every learner's program. `make`
 * may wait long for its turn, so nobody's request waits on it. It throws RunnerUnavailable when the judge could not take
 * it: ask again later.
 */
export interface CodeQuestionAsk {
  /** The problem the code was accepted on. */
  readonly question: CodeQuestion;
  readonly language: string;
  readonly source: string;
  /** At most this many; as many kinds as can be. */
  readonly count: number;
  /** Another seed, other questions. */
  readonly seed: string;
}

/** A question with its answer: the server's alone. Plain JSON, to be kept in a row. */
export interface MadeCodeQuestion extends ShownCodeQuestion {
  readonly answer: readonly string[];
}

export interface CodeQuestionEngine {
  readonly make: (ask: CodeQuestionAsk) => Promise<readonly MadeCodeQuestion[]>;
}

/** Whether questions can be asked of code in this language on this problem; "not yet" otherwise. */
export const canAskAbout = (question: CodeQuestion, language: string): boolean => asksAbout(language) && !isWebQuestion(question);

/** What the browser is sent: the question without its answer. */
export const shownQuestion = ({ kind, inputs, line, change, variable }: MadeCodeQuestion): ShownCodeQuestion => ({ kind, inputs, line, change, variable });

const plain = (text: string): string =>
  text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .trim();

/** Whether the learner's answer is the code's own. Spaces, and quotes left out around a text, are forgiven. */
export function answerRight(question: MadeCodeQuestion, given: CodeAnswerGiven): boolean {
  return question.answer.length > 0 && question.answer.length === given.length && question.answer.every((answer, i) => sameAnswer(answer, given[i]!));
}

function sameAnswer(answer: string, given: string): boolean {
  const [a, b] = [plain(answer), plain(given)];
  if (a === b) return true;
  try {
    const want: unknown = JSON.parse(a);
    if (typeof want === "string" && want === b) return true;
    if (typeof want === "boolean") return a === b.toLowerCase();
    const got: unknown = JSON.parse(b);
    return JSON.stringify(want) === JSON.stringify(got);
  } catch {
    return false;
  }
}

/** The engine without its inside: no question for any code. The one that runs the code takes its place. */
export const NO_QUESTIONS: CodeQuestionEngine = { make: async () => [] };
