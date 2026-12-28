// These two were copied from server.ts by hand, long ago. The server has changed since.
export type Question = string[];
export type Status = { platform: number; minutesLate: number };

/** The line on a board. */
export function statusLine(question: Question, status: Status): string {
  return `${question[0]} ${question[1]}: platform ${status.platform}, ${status.minutesLate} min late`;
}

/** Hands the function back as it is: nothing is remembered yet. */
export function remember(ask: (...args: string[]) => Promise<unknown>): (...args: string[]) => Promise<unknown> {
  return ask;
}
