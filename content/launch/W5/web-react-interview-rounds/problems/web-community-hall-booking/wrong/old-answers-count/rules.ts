import { isGood, steps, type Answers, type Field, type Step } from "./hall";

const wedding = (answers: Answers) => answers["event"] === "Wedding";

/** When a step is needed. A step that is not here always is. */
const needed: Readonly<Record<string, (answers: Answers) => boolean>> = {
  guests: wedding,
  kitchen: (answers) => wedding(answers) && answers["cooking"] === "In the hall",
  meeting: (answers) => answers["event"] === "Meeting",
  game: (answers) => answers["event"] === "Sports",
};

/** The steps that these answers need, in order. */
export const pathOf = (answers: Answers): readonly Step[] => steps.filter((step) => needed[step.id]?.(answers) ?? true);

/** The fields of a step whose answer is missing or wrong. */
export const wrongIn = (step: Step, answers: Answers): readonly Field[] => step.fields.filter((field) => !isGood(field, answers[field.id]));

function costOf(field: Field, answer: string | undefined): number {
  if (field.kind === "choice") return field.choices.find((choice) => choice.text === answer)?.price ?? 0;
  if (field.kind === "number") return (field.each ?? 0) * Number(answer ?? 0);
  return 0;
}

/** What the booking costs: every answer that has been given. */
export const priceOf = (answers: Answers): number =>
  steps.flatMap((step) => step.fields).reduce((sum, field) => sum + costOf(field, answers[field.id]), 0);
