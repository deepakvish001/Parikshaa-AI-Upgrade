import type { McqQuestion, QuestionId, QuestionImage } from "./domain.js";
import { choosesSeveral, chosenOptions, correctOptions, scoreDeterministic } from "./scoring.js";

/**
 * MCQs in a proctored contest (owner, 16 Dec 2026): single or several right options, the question and each option in
 * Markdown (fenced code blocks, `[[img:N]]` for the question's N-th picture), marks and optional negative marks, and an
 * order of its own for each attempt. They live in the contest's exam as ordinary `mcq` questions, so the exam's ledger
 * records every answer and {@link scoreDeterministic} scores it: nothing here is scored in the browser.
 */

export const MCQ_MAX_PER_CONTEST = 100;
export const MCQ_MIN_OPTIONS = 2;
export const MCQ_MAX_OPTIONS = 8;
export const MCQ_MAX_POINTS = 100;
export const MCQ_MAX_IMAGES = 4;
export const MCQ_STEM_MAX = 8000;
export const MCQ_OPTION_MAX = 2000;

/** An mcq as the console writes it. `correct`: the right options' positions (one, or several). */
export interface ContestMcqDraft {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correct: readonly number[];
  readonly points: number;
  /** Marks lost for a wrong answer; 0 or absent: none. A blank answer never loses any. */
  readonly negativeMarks?: number | undefined;
  /** Several right options: a share for each right one chosen, so long as no wrong one is. */
  readonly partialCredit?: boolean | undefined;
  /** Several right options even when only one is right: the page says "choose every right option". */
  readonly multiple?: boolean | undefined;
  /** Show the options in each attempt's own order (default true). */
  readonly shuffleOptions?: boolean | undefined;
  readonly images?: readonly QuestionImage[] | undefined;
}

/** What is wrong with a draft, in words for the console; empty when nothing is. */
export function mcqDraftProblems(draft: ContestMcqDraft): string[] {
  const out: string[] = [];
  if (draft.stem.trim() === "") out.push("Write the question.");
  if (draft.stem.length > MCQ_STEM_MAX) out.push(`The question is longer than ${MCQ_STEM_MAX} characters.`);
  if (draft.options.length < MCQ_MIN_OPTIONS || draft.options.length > MCQ_MAX_OPTIONS) out.push(`Give ${MCQ_MIN_OPTIONS} to ${MCQ_MAX_OPTIONS} options.`);
  if (draft.options.some((o) => o.trim() === "")) out.push("An option is empty.");
  if (draft.options.some((o) => o.length > MCQ_OPTION_MAX)) out.push(`An option is longer than ${MCQ_OPTION_MAX} characters.`);
  const correct = draft.correct;
  if (correct.length === 0) out.push("Mark at least one right option.");
  else if (correct.some((i) => !Number.isInteger(i) || i < 0 || i >= draft.options.length) || new Set(correct).size !== correct.length) {
    out.push("Every right option must be one of the options, marked once.");
  }
  if (correct.length > 1 && draft.multiple === false) out.push("Several right options: let the candidate choose several.");
  if (!Number.isInteger(draft.points) || draft.points < 1 || draft.points > MCQ_MAX_POINTS) out.push(`Marks are a whole number from 1 to ${MCQ_MAX_POINTS}.`);
  const negative = draft.negativeMarks ?? 0;
  if (!Number.isFinite(negative) || negative < 0 || negative > draft.points) out.push("Negative marks are 0 or more, and no more than the marks.");
  if (draft.partialCredit === true && correct.length < 2) out.push("Partial credit needs more than one right option.");
  if ((draft.images?.length ?? 0) > MCQ_MAX_IMAGES) out.push(`At most ${MCQ_MAX_IMAGES} pictures.`);
  for (const image of draft.images ?? []) {
    if (!/^[0-9a-f]{64}$/.test(image.media)) out.push("A picture is not an uploaded one.");
    if (image.alt.trim() === "") out.push("Every picture needs a description, for a screen reader.");
  }
  return out;
}

/** The exam's question for a draft. Several right options (or `multiple`) are kept as `correctIndices`. */
export function mcqQuestionOf(id: QuestionId, draft: ContestMcqDraft): McqQuestion {
  const correct = [...draft.correct].sort((a, b) => a - b);
  const several = correct.length > 1 || draft.multiple === true;
  const negative = draft.negativeMarks ?? 0;
  return {
    id,
    kind: "mcq",
    stem: draft.stem,
    maxScore: draft.points,
    options: [...draft.options],
    correctIndex: correct[0] ?? 0,
    ...(several ? { correctIndices: correct } : {}),
    ...(draft.partialCredit === true && correct.length > 1 ? { partialCredit: true } : {}),
    ...(negative > 0 ? { negativeMarks: negative } : {}),
    shuffleOptions: draft.shuffleOptions !== false,
    ...(draft.images !== undefined && draft.images.length > 0 ? { images: draft.images.map((i) => ({ media: i.media, alt: i.alt })) } : {}),
    rubric: [],
  };
}

/** A question back as a draft, for the console's editor. */
export function mcqDraftOf(question: McqQuestion): ContestMcqDraft {
  return {
    stem: question.stem,
    options: question.options,
    correct: [...correctOptions(question)].sort((a, b) => a - b),
    points: question.maxScore,
    negativeMarks: question.negativeMarks ?? 0,
    partialCredit: question.partialCredit === true,
    multiple: choosesSeveral(question),
    shuffleOptions: question.shuffleOptions !== false,
    images: question.images ?? [],
  };
}

/** A small, fast hash of a string to 32 bits (FNV-1a): a seed, never a secret. */
function seedOf(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * The positions 0..n-1 in an order fixed by `seed` (an attempt and a question): the same on every load, different
 * between neighbours in a classroom. Fisher-Yates over a xorshift stream.
 */
export function shuffledOrder(seed: string, n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  let x = seedOf(seed) || 1;
  for (let i = n - 1; i > 0; i--) {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    const j = x % (i + 1);
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

/** Why an answer cannot be recorded for this question; null when it can. "" is no answer (a cleared choice). */
export function mcqAnswerProblem(question: McqQuestion, answer: string): string | null {
  const chosen = chosenOptions(answer);
  if (chosen === null) return "An answer is the chosen options' positions, such as 2 or 0,3.";
  if ([...chosen].some((i) => i >= question.options.length)) return "That option is not one of this question's.";
  if (chosen.size > 1 && !choosesSeveral(question)) return "Choose one option.";
  if (chosen.size > 0 && answer.trim().split(",").length !== chosen.size) return "An option is named twice.";
  return null;
}

/** One answer in a canonical form: positions ascending ("2,0" → "0,2"). */
export function normalMcqAnswer(answer: string): string {
  const chosen = chosenOptions(answer);
  return chosen === null ? answer.trim() : [...chosen].sort((a, b) => a - b).join(",");
}

export interface McqMark {
  readonly questionId: QuestionId;
  /** The answer as recorded ("" for none). */
  readonly answer: string;
  readonly score: number;
  readonly maxScore: number;
  readonly correct: readonly number[];
}

export interface McqMarks {
  readonly score: number;
  readonly maxScore: number;
  readonly answered: number;
  readonly right: number;
  readonly items: readonly McqMark[];
}

/** Every mcq's marks for one attempt's last answers (a missing one is none). Server-side only: it reads the key. */
export function scoreMcqs(questions: readonly McqQuestion[], answers: ReadonlyMap<string, string>): McqMarks {
  const items: McqMark[] = [];
  let score = 0;
  let maxScore = 0;
  let answered = 0;
  let right = 0;
  for (const question of questions) {
    const answer = answers.get(question.id) ?? "";
    const scored = scoreDeterministic(question, answer)!;
    const value = Math.round(scored.score * 100) / 100;
    items.push({ questionId: question.id, answer, score: value, maxScore: question.maxScore, correct: [...correctOptions(question)].sort((a, b) => a - b) });
    score += value;
    maxScore += question.maxScore;
    if (answer.trim() !== "") answered += 1;
    if (value === question.maxScore) right += 1;
  }
  return { score: Math.round(score * 100) / 100, maxScore, answered, right, items };
}
