import { scoreMcqs, type Exam, type McqQuestion, type QuestionImage } from "@parikshaa/core";

/**
 * A candidate's MCQs on their result page (lane CB; review fix): each question as written, the options they chose,
 * and, once the results are published, the right options and the marks. Before that only how many they answered: a
 * mark would tell others the key while the review runs. MCQ marks are kept apart from the coding board's rank.
 */
export interface LearnerMcqResult {
  readonly questions: number;
  readonly maxScore: number;
  readonly answered: number;
  /** null until the results are published. */
  readonly score: number | null;
  readonly items: readonly {
    readonly number: number;
    readonly stem: string;
    readonly images: readonly QuestionImage[];
    readonly options: readonly string[];
    readonly points: number;
    readonly negativeMarks: number;
    readonly multiple: boolean;
    /** The chosen options' positions as written. */
    readonly chosen: readonly number[];
    readonly correct: readonly number[] | null;
    readonly score: number | null;
  }[];
}

const positions = (answer: string): number[] =>
  answer.trim() === "" ? [] : answer.split(",").map((n) => Number(n.trim())).filter((n) => Number.isInteger(n) && n >= 0).sort((a, b) => a - b);

/** null when the contest has no MCQs. */
export function learnerMcqResult(exam: Exam, answers: ReadonlyMap<string, string>, published: boolean): LearnerMcqResult | null {
  const questions = exam.questions.filter((q): q is McqQuestion => q.kind === "mcq");
  if (questions.length === 0) return null;
  const marks = scoreMcqs(questions, answers);
  return {
    questions: questions.length,
    maxScore: marks.maxScore,
    answered: marks.answered,
    score: published ? marks.score : null,
    items: questions.map((q, i) => {
      const mark = marks.items[i]!;
      return {
        number: i + 1,
        stem: q.stem,
        images: q.images ?? [],
        options: q.options,
        points: q.maxScore,
        negativeMarks: q.negativeMarks ?? 0,
        multiple: (q.correctIndices?.length ?? 0) > 0,
        chosen: positions(mark.answer),
        correct: published ? mark.correct : null,
        score: published ? mark.score : null,
      };
    }),
  };
}
