import type { ProctorEventKindName } from "@parikshaa/core/browser";
import type { BeatAnswer, BeatStatus, ScreenSnapshot } from "../contest/client.ts";

/**
 * Where a contest page's proctoring sends what it observes (docs/learn/CONTEST.md §6, §6.7; lane C0b's contract,
 * filled by lane C3 from the contest's client, used by lane C2's detectors): events in batches, webcam photos,
 * pictures of the shared screen, and the beat.
 *
 * The detectors never call the API themselves: they hand everything to a transport, so they are tested with
 * {@link memoryTransport} and the page decides how it travels (a queue kept on the device while offline, keepalive
 * when the page closes). What is sent is the page's report, which a changed browser could forge: the server keeps its
 * own observations apart (beat gaps, photos that stop), and every one is for a person to weigh, never a verdict.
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

/** How a send should travel: `keepalive` when the page is closing (pagehide), so it is not cut off. */
export interface SendOptions {
  readonly keepalive?: boolean;
}

export interface ProctorTransport {
  /** A batch of events (at most 50); urgent ones go alone, at once (core URGENT_EVENTS). */
  events(events: readonly PageEvent[], options?: SendOptions): Promise<void>;
  /** A webcam photo: a JPEG, base64, at most 250 KB. */
  snapshot(image: string, options?: SendOptions): Promise<void>;
  /** A picture of the shared screen: at the interval, or for an event. */
  screenSnapshot(shot: ScreenSnapshot, options?: SendOptions): Promise<void>;
  /** The page's beat, every 15 seconds: what it sees, and back what the server says. */
  beat(status: BeatStatus): Promise<BeatAnswer>;
}

/** Every send a {@link memoryTransport} took, in order. */
export type Sent =
  | { readonly type: "events"; readonly events: readonly PageEvent[]; readonly keepalive: boolean }
  | { readonly type: "snapshot"; readonly image: string; readonly keepalive: boolean }
  | { readonly type: "screenSnapshot"; readonly shot: ScreenSnapshot; readonly keepalive: boolean }
  | { readonly type: "beat"; readonly status: BeatStatus };

/**
 * A transport that keeps what it is given, for tests: `sent` in order, `answer` to each beat (by default a beat that
 * changes nothing), and `fail` to make the next sends reject, as a network that has gone.
 */
export function memoryTransport(answer: (status: BeatStatus) => BeatAnswer = quietBeat): ProctorTransport & {
  readonly sent: Sent[];
  fail: boolean;
} {
  const sent: Sent[] = [];
  const transport = {
    sent,
    fail: false,
    async events(events: readonly PageEvent[], options: SendOptions = {}) {
      if (transport.fail) throw new Error("offline");
      sent.push({ type: "events", events: [...events], keepalive: options.keepalive === true });
    },
    async snapshot(image: string, options: SendOptions = {}) {
      if (transport.fail) throw new Error("offline");
      sent.push({ type: "snapshot", image, keepalive: options.keepalive === true });
    },
    async screenSnapshot(shot: ScreenSnapshot, options: SendOptions = {}) {
      if (transport.fail) throw new Error("offline");
      sent.push({ type: "screenSnapshot", shot, keepalive: options.keepalive === true });
    },
    async beat(status: BeatStatus) {
      if (transport.fail) throw new Error("offline");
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
