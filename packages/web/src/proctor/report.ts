import type { EventDetail, PageEventKind } from "./transport.ts";

/**
 * How a detector says what it saw (docs/learn/CONTEST.md §6.2): the kind and its small detail. The page's queue
 * (event-queue.ts) stamps the page's clock on it and sends it; the server times it on arrival. Every detector takes
 * one, so each is tested by collecting what it reports.
 */
export type Report = (kind: PageEventKind, detail?: EventDetail) => void;

/** What a detector was told, in order: for tests, and for a page that wants to look before it sends. */
export interface Reported {
  readonly kind: PageEventKind;
  readonly detail?: EventDetail;
}

/** A {@link Report} that keeps what it is told. */
export function collect(): Report & { readonly seen: Reported[] } {
  const seen: Reported[] = [];
  const report = ((kind: PageEventKind, detail?: EventDetail) => {
    seen.push(detail === undefined ? { kind } : { kind, detail });
  }) as Report & { seen: Reported[] };
  report.seen = seen;
  return report;
}

/** A detector running: stop it to take its listeners and timers away. */
export type Stop = () => void;

/** At most this many characters of text in an event's detail (§5.4: strings at most 80). */
export const clip80 = (text: string): string => (text.length <= 80 ? text : text.slice(0, 80));
