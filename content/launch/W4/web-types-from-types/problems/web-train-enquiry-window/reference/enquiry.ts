import type { runningStatus } from "./server";

export type Question = Parameters<typeof runningStatus>;
export type Status = Awaited<ReturnType<typeof runningStatus>>;

/** The line on a board. */
export function statusLine([train, day]: Question, { platform, minutesLate }: Status): string {
  const place = platform === null ? "platform not given yet" : `platform ${platform}`;
  const time = minutesLate === 0 ? "on time" : `${minutesLate} min late`;
  return `${train} ${day}: ${place}, ${time}`;
}

/** The same function, but a question that was asked before gets the answer it got then. A failed answer is forgotten. */
export function remember<A extends readonly unknown[], R>(ask: (...args: A) => Promise<R>): (...args: A) => Promise<R> {
  const answers = new Map<string, Promise<R>>();
  return (...args) => {
    const key = JSON.stringify(args);
    const known = answers.get(key);
    if (known) return known;
    const answer = ask(...args);
    answers.set(key, answer);
    answer.catch(() => answers.delete(key));
    return answer;
  };
}
