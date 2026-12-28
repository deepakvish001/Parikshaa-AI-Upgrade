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
export function remember(ask: any): any {
  const answers = new Map<string, any>();
  return (...args: any[]) => {
    const key = JSON.stringify(args);
    if (!answers.has(key)) answers.set(key, ask(...args).catch((error: any) => { answers.delete(key); throw error; }));
    return answers.get(key);
  };
}
