/** Marks of the opening round, in the order they spoke. */
export const opening: number[] = [8, 6, 7, 9];

/** All the marks of one round, added up. */
export function total(marks: number[]): number {
  let sum = 0;
  for (const mark of marks) sum += mark;
  return sum;
}

/** The line under the total: who spoke. */
export function lineUp(names: string[]): string {
  if (names.length === 0) return "No speakers yet";
  return `Speakers: ${names.join(", ")}`;
}
