import type { RentalForm } from "./forms";

/** One checker for each field of the form, which gets that field's own type. */
export type Checkers<F> = { [K in keyof F]: (value: F[K], all: F) => string | null };

/** A text for each field that is wrong; the others are left out. */
export type Problems<F> = { [K in keyof F]?: string };

/** Asks every field's checker, in the order of the form. */
export function check<F>(form: F, checkers: Checkers<F>): Problems<F> {
  const problems: Problems<F> = {};
  for (const key in form) {
    const problem = checkers[key](form[key], form);
    if (problem !== null) {
      problems[key] = problem;
      break;
    }
  }
  return problems;
}

export const rentalCheckers: Checkers<RentalForm> = {
  name: (value) => (value.trim() === "" ? "Write the rider's name." : null),
  age: (value) => (value === null || value < 18 ? "The rider must be 18 or older." : null),
  hours: (value) => (value === null || value < 1 || value > 12 ? "Hours go from 1 to 12." : null),
  pillion: () => null,
  helmets: (value, all) => {
    if (all.pillion) return value === null || value < 2 ? "Take at least 2 helmets." : null;
    return value === null || value < 1 ? "Take at least 1 helmet." : null;
  },
};
