import type { RentalForm } from "./forms";

// "unknown" says nothing about the field, so no checker can use its value.
export type Checkers<F> = Record<keyof F, (value: unknown, all: F) => string | null>;
export type Problems<F> = Record<string, string>;

/** Finds no problem yet. */
export function check<F>(form: F, checkers: Checkers<F>): Problems<F> {
  return {};
}

export const rentalCheckers = {
  name: (value: string) => (value === "" ? "Write the rider's name." : null),
};
