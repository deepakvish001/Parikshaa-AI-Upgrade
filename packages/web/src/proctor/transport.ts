import type { ProctorEventKindName } from "@parikshaa/core/browser";
import type { BeatAnswer, BeatStatus, ScreenSnapshot } from "../contest/client.ts";

/**
 * Where a contest page's proctoring sends what it observes (docs/learn/CONTEST.md §6, §6.7; lane C0b's contract,
 * filled by lane C3 from the contest's client, used by lane C2's detectors): events in batches, webcam photos,
 * pictures of the shared screen, and the beat.
 *
 * The detectors never call the API themselves: they hand everything to a transport, so they are tested with
 * {@link memoryTransport} and the page decides how it travels (a queue kept on the device while offline, keepalive
 * for the last events when the page closes). What is sent is the page's report, which a changed browser could forge:
 * the server keeps its own observations apart (beat gaps, photos that stop), and every one is for a person to weigh,
 * never a verdict.
 */

/** What only the server observes (core SERVER_ONLY_EVENTS): a page sending one is refused. */
export type ServerOnlyEvent =
  | "session_takeover"
  | "device_changed"
  | "device_cloned"
  | "network_changed"
  | "third_eye_paired"
  | "third_eye_lost"
  | "third_eye_back"
  | "screen_missing"
  | "frozen_camera"
  | "late_entry"
  | "typing_burst"
  | "code_run"
  | "judge_budget_spent";

/** A kind of event a contest page may send. */
export type PageEventKind = Exclude<ProctorEventKindName, ServerOnlyEvent>;

/** Small facts with an event: a flat object, at most 8 keys, strings at most 80 characters (§5.4). */
export type EventDetail = Readonly<Record<string, string | number | boolean | null>>;

/** One observation of the page. The server times it on arrival; `clientAt` (the page's clock) is kept as detail. */
export interface PageEvent {
  readonly kind: PageEventKind;
  /** The page's clock, ms since 1970, when it happened. */
  readonly clientAt: number;
  readonly detail?: EventDetail;
}

/**
 * What a browser lets every keepalive request still in flight carry together (the Fetch standard's 64 KiB); a body
 * past it makes fetch throw, and nothing reaches the server. A batch of 50 events is about 8 KB.
 */
export const KEEPALIVE_BUDGET_BYTES = 64 * 1024;

/**
 * Whether a body may go with keepalive, beside `inFlight` bytes of keepalive requests not yet answered. A batch that
 * does not fit stays queued on the device, for the next load (§6.7).
 */
export function fitsKeepalive(body: string, inFlight = 0): boolean {
  return new TextEncoder().encode(body).length + inFlight <= KEEPALIVE_BUDGET_BYTES;
}

/**
 * How a batch of events should travel: `keepalive`, so a page closing (a reload, the tab shut) does not cut it off,
 * and only when it {@link fitsKeepalive} beside the keepalive requests still in flight. Photos and screen pictures
 * never go so (up to 250 and 300 KB): they wait in memory only (photo-queue.ts), and one the page closes on is lost
 * with it; the server sees photos stop.
 */
export interface SendOptions {
  readonly keepalive?: boolean;
}

/**
 * A send the server refused, by its answer's status, or null for a send that may work if tried again (the network
 * failed, the server asked to wait: 408, 423 while the contest is paused, 425, 429, or any 5xx, or the host stopped it
 * to check the browser: `security_check`). A refused send is
 * not tried again: it would be refused again, and hold back what follows it in a queue. The contest client's
 * ApiError carries `status`; anything without one is the network's failure.
 */
export function refusalOf(error: unknown): number | null {
  const status = typeof error === "object" && error !== null ? (error as { readonly status?: unknown }).status : undefined;
  if (typeof status !== "number" || !Number.isInteger(status) || status < 400 || status >= 500) return null;
  if (refusalCodeOf(error) === "security_check") return null;
  return WAIT_STATUSES.has(status) ? null : status;
}

/** Answers that ask to try later, not refusals. */
const WAIT_STATUSES: ReadonlySet<number> = new Set([408, 423, 425, 429]);

/**
 * The server's code for a refusal (`invalid_state`, `session_superseded`...), from the contest client's ApiError; null
 * when there is none. With {@link refusalOf}, it tells a kind the contest does not record (409 invalid_state) from
 * the contest moving to another device (409 session_superseded).
 */
export function refusalCodeOf(error: unknown): string | null {
  const code = typeof error === "object" && error !== null ? (error as { readonly code?: unknown }).code : undefined;
  return typeof code === "string" ? code : null;
}

/** Why a webcam photo was taken: the interval, or an event the page saw (`event:no_face`). The server counts the two apart. */
export type SnapshotTrigger = "interval" | `event:${string}`;

/** What goes with a webcam photo (§5.2: `trigger` in the body of POST /attempts/me/snapshots). */
export interface SnapshotOptions {
  /** Absent: the interval's. */
  readonly trigger?: SnapshotTrigger;
}

export interface ProctorTransport {
  /**
   * A batch of events (at most 50), in the page's order. An urgent one (core URGENT_EVENTS) goes at once, with any that
   * wait before it; a batch goes with keepalive whenever it {@link fitsKeepalive}, so a page closing does not cut it off.
   */
  events(events: readonly PageEvent[], options?: SendOptions): Promise<void>;
  /**
   * A webcam photo: a JPEG, base64, at most 250 KB. Never keepalive. `trigger` says why: one for an event goes as
   * `event:<kind>` (the page fills the body's `trigger`), so a reviewer sees which finding it is for and the server
   * counts it apart from the interval's.
   */
  snapshot(image: string, options?: SnapshotOptions): Promise<void>;
  /** A picture of the shared screen, at the interval or for an event: at most 300 KB. Never keepalive. */
  screenSnapshot(shot: ScreenSnapshot): Promise<void>;
  /** The page's beat, every 15 seconds: what it sees, and back what the server says. */
  beat(status: BeatStatus): Promise<BeatAnswer>;
}

/** Every send a {@link memoryTransport} took, in order. */
export type Sent =
  | { readonly type: "events"; readonly events: readonly PageEvent[]; readonly keepalive: boolean }
  | { readonly type: "snapshot"; readonly image: string; readonly trigger?: SnapshotTrigger }
  | { readonly type: "screenSnapshot"; readonly shot: ScreenSnapshot }
  | { readonly type: "beat"; readonly status: BeatStatus };

/**
 * A transport that keeps what it is given, for tests: `sent` in order, `answer` to each beat (by default a beat that
 * changes nothing), and `fail` to make the next sends reject: `true` as a network that has gone, or the error to
 * throw (one with a `status`, as the server refusing).
 */
export function memoryTransport(answer: (status: BeatStatus) => BeatAnswer = quietBeat): ProctorTransport & {
  readonly sent: Sent[];
  fail: boolean | Error;
} {
  const sent: Sent[] = [];
  const failing = () => {
    if (transport.fail === false) return;
    throw transport.fail === true ? new Error("offline") : transport.fail;
  };
  const transport = {
    sent,
    fail: false as boolean | Error,
    async events(events: readonly PageEvent[], options: SendOptions = {}) {
      failing();
      if (options.keepalive === true && !fitsKeepalive(JSON.stringify({ events }))) throw new TypeError("A keepalive body over 64 KiB is refused");
      sent.push({ type: "events", events: [...events], keepalive: options.keepalive === true });
    },
    async snapshot(image: string, options: SnapshotOptions = {}) {
      failing();
      sent.push(options.trigger === undefined ? { type: "snapshot", image } : { type: "snapshot", image, trigger: options.trigger });
    },
    async screenSnapshot(shot: ScreenSnapshot) {
      failing();
      sent.push({ type: "screenSnapshot", shot });
    },
    async beat(status: BeatStatus) {
      failing();
      sent.push({ type: "beat", status });
      return answer(status);
    },
  };
  return transport;
}

/** A beat's answer that changes nothing: live, unpaused, an hour left. */
function quietBeat(): BeatAnswer {
  const now = Date.now();
  return {
    state: "in_progress",
    now: new Date(now).toISOString(),
    endsAt: new Date(now + 60 * 60_000).toISOString(),
    revealAt: new Date(now - 60_000).toISOString(),
    paused: false,
    warnings: [],
    announcements: 0,
    clarifications: 0,
    eye: null,
    boardVersion: "0",
  };
}
