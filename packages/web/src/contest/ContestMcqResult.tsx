import { ListChecks } from "lucide-react";
import type { ContestMcq, McqResult } from "./client.ts";
import { McqQuestionView } from "./ContestMcqs.tsx";

/**
 * The MCQ part of a learner's result (lane CB; review fix), in a chunk of its own: how many they answered, and once
 * the results are published their marks and each question with the right options. MCQ marks are counted apart from
 * the board's rank, and the page says so.
 */
export function ContestMcqResult({ mcq }: { readonly mcq: McqResult }) {
  const asView = (item: McqResult["items"][number]): ContestMcq => ({
    id: `r${item.number}`,
    number: item.number,
    stem: item.stem,
    images: item.images,
    options: item.options.map((text, index) => ({ index, text })),
    multiple: item.multiple,
    points: item.points,
    negativeMarks: item.negativeMarks,
    answer: item.chosen.join(","),
    review: item.correct === null ? null : { correct: item.correct, score: item.score ?? 0 },
  });
  return (
    <section className="ct-card" aria-labelledby="ct-mcq-result-h">
      <h2 className="ct-card-title" id="ct-mcq-result-h">
        <ListChecks aria-hidden="true" />
        MCQs
      </h2>
      <p>
        {mcq.score === null
          ? `You answered ${mcq.answered} of ${mcq.questions}. Your marks show here when the results are published.`
          : `You scored ${mcq.score} of ${mcq.maxScore} marks, answering ${mcq.answered} of ${mcq.questions}.`}
      </p>
      <p className="ct-small ct-muted">MCQ marks are counted separately from the scoreboard's rank.</p>
      {mcq.score === null ? null : mcq.items.map((item) => <McqQuestionView key={item.number} mcq={asView(item)} answer={item.chosen.join(",")} disabled onAnswer={() => undefined} />)}
    </section>
  );
}
