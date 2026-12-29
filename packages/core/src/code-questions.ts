/**
 * Questions on somebody's own accepted code (docs/learn/PROOF-BUILD.md, P2 and P3). What is here is what the browser
 * and the server share; the questions are made, and their answers found, by running the code on the judge
 * (api code-questions.ts). No model is asked.
 */

export const CODE_QUESTION_KINDS = ["output", "change", "value"] as const;
/**
 * - `output`: what the code gives on an input.
 * - `change`: a line is changed; on which of these inputs does the code then give something else.
 * - `value`: what a variable holds once a loop has ended.
 */
export type CodeQuestionKind = (typeof CODE_QUESTION_KINDS)[number];

/** The languages whose code can be asked about; the rest is "not yet". */
export const CODE_QUESTION_LANGUAGES = ["python", "cpp", "java", "javascript"] as const;
export type CodeQuestionLanguage = (typeof CODE_QUESTION_LANGUAGES)[number];
export const asksAbout = (language: string): language is CodeQuestionLanguage => (CODE_QUESTION_LANGUAGES as readonly string[]).includes(language);

/** A question as the browser gets it: never its answer. */
export interface ShownCodeQuestion {
  readonly kind: CodeQuestionKind;
  /** What the code is given. `output`: one input, or a few to answer one by one. `change`: the options. `value`: one. */
  readonly inputs: readonly string[];
  /** The 1-based line it is about, in the code as it was submitted: the changed one, or where the loop starts. */
  readonly line: number | null;
  /** `change`: the line as it is and as it would be. */
  readonly change: { readonly from: string; readonly to: string } | null;
  /** `value`: the variable. */
  readonly variable: string | null;
}

/**
 * What the learner says: `output`, one text an input; `change`, the option's place from 0, as text; `value`, one text.
 */
export type CodeAnswerGiven = readonly string[];
