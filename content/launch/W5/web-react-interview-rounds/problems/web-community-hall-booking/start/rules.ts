import { steps, type Answers, type Step } from "./hall";

/** The steps that these answers need, in order. */
export function pathOf(answers: Answers): readonly Step[] {
  return steps;
}

/** What the booking costs. */
export function priceOf(answers: Answers): number {
  return 0;
}
