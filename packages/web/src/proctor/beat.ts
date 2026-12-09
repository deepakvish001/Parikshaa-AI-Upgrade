import { BEAT_EVERY_MS } from "@parikshaa/core/browser";
import type { BeatAnswer, BeatStatus } from "../contest/client.ts";
import { refusalOf, type ProctorTransport } from "./transport.ts";
import type { Report, Stop } from "./report.ts";

/**
 * The contest page's beat (docs/learn/CONTEST.md §6.7; lane C2): every 15 seconds the page says what it sees (in full
 * screen, the camera on, a face, the phone...) and the server answers with what the page must know (the time left,
 * a pause, warnings, announcements, the board's version). The wall shows the candidate's state from it.
 *
 * Two beats failed in a row, or the browser saying it is offline, is the page offline: it says so (`offline`) and,
 * when a beat works again, `online { awayMs }`. Those two are the page's own account, for showing; the rule a reviewer
 * reads is the server's, from the gap between beats it received, which a page cannot shorten.
 *
 * The server's clock comes with every answer, so the page can count down to the server's end, not its own clock's.
 *
 * A beat the server refuses (a 4xx answer: the contest moved to another device, the attempt is over) is no network
 * failure, and does not make the page offline: the refusal goes to {@link BeatOptions.onRefused}, for the page to show
 * what it means.
 */

export const OFFLINE_AFTER_FAILURES = 2;

export interface BeatOptions {
  readonly transport: ProctorTransport;
  /** What to say, read at each beat. */
  readonly status: () => BeatStatus;
  readonly report: Report;
  readonly onAnswer?: (answer: BeatAnswer) => void;
  readonly onOnline?: (online: boolean) => void;
  /** The server refused the beat (its error, with the status): the page shows why (session_superseded, say). */
  readonly onRefused?: (error: unknown) => void;
  readonly every?: number;
  readonly now?: () => number;
  readonly win?: Window | null;
}

export interface Beat {
  /** Beat now (the network is back, or the page wants an answer at once). */
  beatNow(): Promise<void>;
  online(): boolean;
  /** The server's clock, as far as the last answer tells (ms since 1970). */
  serverNow(): number;
  stop: Stop;
}

export function startBeat(options: BeatOptions): Beat {
  const now = options.now ?? Date.now;
  const win = options.win === undefined ? (typeof window === "undefined" ? null : window) : options.win;
  let failures = 0;
  let offlineSince: number | null = null;
  let offset = 0;
  let inFlight = false;
  let stopped = false;

  const goOffline = () => {
    if (offlineSince !== null) return;
    offlineSince = now();
    options.report("offline");
    options.onOnline?.(false);
  };
  const goOnline = () => {
    if (offlineSince === null) return;
    const awayMs = Math.max(0, now() - offlineSince);
    offlineSince = null;
    options.report("online", { awayMs });
    options.onOnline?.(true);
  };

  const beatNow = async () => {
    if (inFlight || stopped) return;
    inFlight = true;
    const sentAt = now();
    try {
      const answer = await options.transport.beat(options.status());
      if (stopped) return;
      failures = 0;
      const server = Date.parse(answer.now);
      // Half the round trip: when the server wrote its clock, as near as the page can tell.
      if (Number.isFinite(server)) offset = server - (sentAt + now()) / 2;
      goOnline();
      options.onAnswer?.(answer);
    } catch (error) {
      if (stopped) return;
      if (refusalOf(error) !== null) {
        // The server answered: the network works.
        failures = 0;
        goOnline();
        options.onRefused?.(error);
        return;
      }
      failures++;
      if (failures >= OFFLINE_AFTER_FAILURES) goOffline();
    } finally {
      inFlight = false;
    }
  };

  const onOffline = () => goOffline();
  const onOnline = () => void beatNow();
  const timer = setInterval(() => void beatNow(), options.every ?? BEAT_EVERY_MS);
  win?.addEventListener("offline", onOffline);
  win?.addEventListener("online", onOnline);
  if (win?.navigator.onLine === false) goOffline();
  void beatNow();

  return {
    beatNow,
    online: () => offlineSince === null,
    serverNow: () => now() + offset,
    stop() {
      stopped = true;
      clearInterval(timer);
      win?.removeEventListener("offline", onOffline);
      win?.removeEventListener("online", onOnline);
    },
  };
}
