import { refusalOf } from "./transport.ts";

/**
 * Photos that could not be sent yet (docs/learn/CONTEST.md §6.7; lane C2): while the network is gone, the newest
 * {@link PHOTO_QUEUE_SIZE} wait in memory (never on disk) and go, oldest first, once a send works again. Older ones
 * are dropped: the server's own check sees that photos stopped coming, and says so to a reviewer.
 *
 * A photo the server refuses (a 4xx answer, transport.ts refusalOf: too large, the attempt over) is dropped, not
 * kept: it would be refused again, and hold back the photos after it. {@link photoQueue}'s `onRefused` hears why.
 *
 * One queue per kind of photo (webcam, screen), so a screen picture never holds a webcam photo back.
 */

export const PHOTO_QUEUE_SIZE = 5;

export interface PhotoQueue<T> {
  /** Send this one, after any still waiting; if sending fails, it waits. */
  send(item: T): Promise<void>;
  /** Try again what waits (the network is back). */
  retry(): Promise<void>;
  readonly waiting: number;
}

export function photoQueue<T>(deliver: (item: T) => Promise<void>, size = PHOTO_QUEUE_SIZE, onRefused?: (error: unknown) => void): PhotoQueue<T> {
  const waiting: T[] = [];
  let sending: Promise<void> | null = null;

  const trim = () => {
    while (waiting.length > size) waiting.shift();
  };
  const drain = async () => {
    while (waiting.length > 0) {
      const item = waiting.shift()!;
      try {
        await deliver(item);
      } catch (error) {
        if (refusalOf(error) !== null) {
          onRefused?.(error);
          continue;
        }
        waiting.unshift(item);
        trim();
        return;
      }
    }
  };
  const run = (): Promise<void> => {
    sending ??= drain().finally(() => {
      sending = null;
    });
    return sending;
  };

  return {
    async send(item) {
      waiting.push(item);
      trim();
      await sending;
      await run();
    },
    retry: () => run(),
    get waiting() {
      return waiting.length;
    },
  };
}
