import { SERVER_ONLY_EVENTS, countedExit, type ProctorEventKindName, type ProctorEventSource } from "./contest.js";
import type { ProctoringPolicy } from "./domain.js";

/**
 * Integrity cases (docs/learn/CONTEST.md §5.10, §12.1; lane C0a): from signals to a person's decision.
 *
 * A signal (a proctoring event, a similarity pair) is an observation. When the signals of an attempt cross one of the
 * rules below, a case is opened; nothing else happens by itself. A reviewer clears it or confirms it with a reason; a
 * second reviewer countersigns it or disagrees (it is open again); the learner is told by email and may appeal; a third
 * person hears the appeal. Only a case confirmed, countersigned, told and final, of a rated contest, may ever be shown
 * publicly ({@link publicEligible}). How many different people that takes is the organisation's setting (1-3; owner,
 * 8 Dec 2026): with one, the same person may do each step, a case says it was a single review, and an appeal is not
 * decided within a day of being made.
 *
 * The rules read counts (proctor_event_counts, migration 0093), never the event rows: rows are capped per kind, counts
 * are not, so filling the store with one harmless kind cannot hide another. Each event adds to the counts
 * {@link counterUpdatesOf} says, the same on every server, kept apart by who observed it (the page, the phone, the
 * server); a span still open when the rules run counts up to then. Every time is the server's.
 */

// --- the vocabulary ----------------------------------------------------------------------------------------------------

export const INTEGRITY_KINDS = [
  "tab_switches",
  "fullscreen_exits",
  "paste_outside",
  "devtools",
  "no_face",
  "many_faces",
  "face_turned",
  "face_check",
  "camera",
  "screen_share",
  "second_screen",
  "voice",
  "sessions",
  "third_eye",
  "offline",
  "typing",
  "late_entry",
  "identity",
  "proxy",
  "similarity",
  "manual",
] as const;
export type IntegrityKind = (typeof INTEGRITY_KINDS)[number];

export const CASE_STATES = ["open", "cleared", "confirmed", "appealed", "upheld", "overturned"] as const;
export type CaseState = (typeof CASE_STATES)[number];

export type CaseSeverity = "warn" | "high";
/** A rule opened it, a reviewer sent a similarity pair on, or a person opened it (an invigilator's observation). */
export type CaseOrigin = "rule" | "similarity" | "person";

/** One piece of a case's evidence, by what it is and its id there; `at` is the server's time of it. */
export interface CaseEvidence {
  readonly type: "event" | "media" | "pair" | "submission" | "note";
  readonly id: string;
  readonly at: string;
}

/** Photos within this of an event of a case go with it as evidence (§5.10). */
export const EVIDENCE_AROUND_MS = 2 * 60_000;
/** A case still open this many days after its contest ends is cleared by the system (never public), and its photos go. */
export const EVIDENCE_KEEP_DAYS = 180;
export const DEFAULT_APPEAL_DAYS = 7;
/** Different people a case takes, decide, countersign and appeal, unless the organisation sets fewer (§12.1). */
export const DEFAULT_MIN_REVIEWERS = 3;
/** With one reviewer, an appeal is decided no sooner than this after it was made: not in haste (§12.1). */
export const SINGLE_REVIEW_APPEAL_WAIT_MS = 24 * 60 * 60_000;

const DAY_MS = 24 * 60 * 60_000;
/** Until when a contest's cases keep their evidence: its end and {@link EVIDENCE_KEEP_DAYS}. */
export const evidenceUntil = (contestEndsAt: number): number => contestEndsAt + EVIDENCE_KEEP_DAYS * DAY_MS;
/** The last day of an appeal: counted from when the learner was told, not from the countersign. */
export const appealDeadline = (notifiedAt: number, appealDays: number): number => notifiedAt + appealDays * DAY_MS;

// --- counts (proctor_event_counts) ---------------------------------------------------------------------------------------

/**
 * One key's count for an attempt: how many, for how long in all (spans that ended), and since when a span it times is
 * open, on the server's clock (null: none is). An open span counts up to the moment the rules run
 * ({@link evaluateRules}): a camera covered until the end is a camera covered for that long.
 */
export interface EventCount {
  readonly n: number;
  readonly awayMs: number;
  readonly openSince: number | null;
}
/**
 * An attempt's counts, by key: an event's own kind from the page; `<kind>.phone` from the phone; `<kind>.server` for
 * the server's observation of a kind the page sends too (offline, camera_off, face_check_unavailable); and the derived
 * keys `fullscreen_exit.counted` and `blur.long` ({@link counterUpdatesOf}).
 */
export type EventCounts = Readonly<Record<string, EventCount>>;

/**
 * What one event does to one key's count: adds to how many, adds a time it carries of its own, and opens the span the
 * key times (`lastedMs`: how long it had lasted when it was seen, as the server's offline says after a gap) or closes it
 * (lasting `reportedMs` by the event's word; 0: not said, and the server's own measure is taken).
 */
export interface CounterUpdate {
  readonly key: string;
  readonly n: number;
  readonly awayMs: number;
  readonly span?: { readonly opens: true; readonly lastedMs: number } | { readonly opens: false; readonly reportedMs: number };
}

/** An event, as counted. */
export interface CountedEvent {
  readonly kind: string;
  readonly source?: ProctorEventSource;
  readonly detail?: Readonly<Record<string, unknown>> | null;
}

/**
 * The kinds that end a span, and the kinds whose span each may end: the first unless the event's `detail.from` names
 * another (a `face_back` from a turned face, a `camera_on` once the lens is no longer covered).
 */
const SPAN_ENDS: Readonly<Record<string, readonly string[]>> = {
  tab_visible: ["tab_hidden"],
  focus: ["blur"],
  fullscreen_return: ["fullscreen_exit"],
  face_back: ["no_face", "face_turned"],
  camera_on: ["camera_off", "camera_blocked"],
  screen_share_on: ["screen_share_off"],
  online: ["offline"],
  third_eye_back: ["third_eye_lost"],
};
/** Whether a kind begins a span (no top-level call: a client that does not count carries none of this). */
const beginsSpan = (kind: string): boolean => Object.values(SPAN_ENDS).some((begun) => begun.includes(kind));

/** A window away for longer than this counts as switching away (§5.10); a moment's blur (an OS popup) does not. */
export const LONG_BLUR_MS = 2_000;
/** No span is longer than a contest can be. */
const MAX_SPAN_MS = 12 * 60 * 60_000;

const durationOf = (detail: CountedEvent["detail"]): number => {
  const value = detail?.["awayMs"] ?? detail?.["gapMs"];
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.min(Math.round(value), MAX_SPAN_MS) : 0;
};

/**
 * The key an event counts under. The phone's are its own (`tab_hidden.phone`: the phone went to the background, not
 * the laptop's tab), and so is the server's observation of a kind the page also reports (`camera_off.server`: no
 * webcam photo came), so no rule mistakes one device or observer for another and no span is ended by the wrong one.
 * A kind only the server observes keeps its name.
 */
export function counterKeyOf(kind: string, source: ProctorEventSource | undefined): string {
  if (source === "phone") return `${kind}.phone`;
  if (source === "server" && !SERVER_ONLY_EVENTS.has(kind as ProctorEventKindName)) return `${kind}.server`;
  return kind;
}

/**
 * What one event adds to an attempt's counts (§5.10; lane C0a's contract for C1b, which keeps them, and C2, which
 * sends the events):
 *
 * - one to its own key ({@link counterKeyOf});
 * - a kind that begins a span (tab_hidden, blur, fullscreen_exit, no_face, face_turned, camera_off, camera_blocked,
 *   screen_share_off, offline, third_eye_lost) opens it on its key, at the server's time less any time the event says
 *   had passed already (`detail.gapMs`: the server's offline after 45 s of silence, its third_eye_lost after 60 s);
 * - a kind that ends one closes the span of the kind it ends, from the same observer, adding the time it reports
 *   (`detail.awayMs`, or the server's `gapMs`), or the server's own measure when it reports none;
 * - any other kind adds the time it carries to its own key (the server's face_check_unavailable);
 * - the page's derived counts the rules read: a counted exit from full screen ({@link countedExit}), and a window away
 *   longer than {@link LONG_BLUR_MS} without the tab hidden (`blur.long`). Switching tabs blurs the window too: the
 *   page marks that focus `detail.hidden: true` (or sends no blur and focus while the tab is hidden), so one switch is
 *   one switch, not a tab_hidden and a long blur.
 *
 * The phone's events count only (its spans are the server's third_eye_lost). The server sends the end of every span it
 * begins: `online` on the first beat after its offline, `camera_on` on the first webcam photo after its camera_off,
 * third_eye_back after third_eye_lost; until then the span counts on.
 */
export function counterUpdatesOf(event: CountedEvent): readonly CounterUpdate[] {
  const source = event.source;
  const key = counterKeyOf(event.kind, source);
  const ms = durationOf(event.detail);
  const spans = source !== "phone";
  const ends = Object.hasOwn(SPAN_ENDS, event.kind) ? SPAN_ENDS[event.kind] : undefined;
  const out: CounterUpdate[] = [];
  if (spans && beginsSpan(event.kind)) {
    out.push({ key, n: 1, awayMs: 0, span: { opens: true, lastedMs: ms } });
  } else if (ends !== undefined) {
    out.push({ key, n: 1, awayMs: 0 });
    const from = event.detail?.["from"];
    const begun = typeof from === "string" && ends.includes(from) ? from : ends[0]!;
    const span = counterKeyOf(begun, source);
    out.push(spans ? { key: span, n: 0, awayMs: 0, span: { opens: false, reportedMs: ms } } : { key: span, n: 0, awayMs: ms });
  } else {
    out.push({ key, n: 1, awayMs: ms });
  }
  if (source === undefined || source === "page") {
    if (countedExit(event)) out.push({ key: "fullscreen_exit.counted", n: 1, awayMs: 0 });
    if (event.kind === "focus" && ms > LONG_BLUR_MS && event.detail?.["hidden"] !== true) out.push({ key: "blur.long", n: 1, awayMs: 0 });
  }
  return out;
}

/** No count yet. */
export const NO_COUNT: EventCount = { n: 0, awayMs: 0, openSince: null };

/**
 * A count after one update, the event having reached the server at `at` (ms): what proctor_event_counts holds, row by
 * row, kept by the store in SQL the same way. A span opened twice keeps when it first opened; one closed that was
 * never opened adds only the time its end reports.
 */
export function applyCounterUpdate(before: EventCount | undefined, update: CounterUpdate, at: number): EventCount {
  const now = before ?? NO_COUNT;
  let awayMs = now.awayMs + update.awayMs;
  let openSince = now.openSince;
  if (update.span?.opens === true) {
    openSince ??= at - update.span.lastedMs;
  } else if (update.span?.opens === false) {
    const measured = openSince === null ? 0 : Math.max(0, at - openSince);
    awayMs += Math.min(update.span.reportedMs > 0 ? update.span.reportedMs : measured, MAX_SPAN_MS);
    openSince = null;
  }
  return { n: now.n + update.n, awayMs, openSince };
}

// --- the rules (§5.10) ------------------------------------------------------------------------------------------------------

/** What a rule may know beyond the counts; the service works these out. */
export interface RuleContext {
  readonly policy: ProctoringPolicy | null;
  /** The identity check, as a person decided it; absent when none was asked. */
  readonly identity?: "not_taken" | "pending" | "verified" | "rejected";
  /** A late entrant shares a network, or a similar submission, with someone who came in before them. */
  readonly lateEntryShared?: boolean;
  /** The same photo in another attempt; the same address and browser as another registration, with some other signal. */
  readonly proxy?: { readonly samePhoto: boolean; readonly sameOriginWithOtherSignal: boolean };
}

/** A rule an attempt's counts crossed: the case to open, or to add to. */
export interface RuleHit {
  readonly kind: IntegrityKind;
  readonly severity: CaseSeverity;
  /** As the case keeps it: 'tab_switches>15'. */
  readonly rule: string;
  /** For the reviewer, in plain words: what was counted. */
  readonly summary: string;
}

/** A key's count as a rule reads it: how many, and for how long so far, an open span's time included. */
export interface CountSoFar {
  readonly n: number;
  readonly awayMs: number;
}
type Count = (key: string) => CountSoFar;

export interface IntegrityRule {
  readonly kind: IntegrityKind;
  readonly severity: CaseSeverity;
  readonly rule: string;
  readonly crossed: (count: Count, context: RuleContext) => boolean;
  readonly summary: (count: Count, context: RuleContext) => string;
}

const MIN = 60_000;
const minutes = (ms: number) => `${Math.round(ms / 6_000) / 10} min`;
const n = (c: Count, ...keys: string[]) => keys.reduce((sum, k) => sum + c(k).n, 0);
const away = (c: Count, ...keys: string[]) => keys.reduce((sum, k) => sum + c(k).awayMs, 0);
const switches = (c: Count) => n(c, "tab_hidden", "blur.long");
const switchSummary = (c: Count) => `Left the tab or the window ${switches(c)} times`;
/** The page and the server may both see the camera go: the longer of the two, never their sum. */
const cameraAway = (c: Count) => Math.max(away(c, "camera_off", "camera_blocked"), away(c, "camera_off.server"));
const faceCheckAway = (c: Count) => Math.max(away(c, "face_check_unavailable"), away(c, "face_check_unavailable.server"));

/**
 * The rules, in one place (§5.10, HV §6's thresholds). A kind may have a warn rule and a high one; an attempt crossing
 * both gets one case, high ({@link evaluateRules}). Similarity cases are opened by a reviewer from a pair, manual ones
 * by a person: no rule opens those.
 */
export const INTEGRITY_RULES: readonly IntegrityRule[] = [
  { kind: "tab_switches", severity: "warn", rule: "tab_switches>5", crossed: (c) => switches(c) > 5, summary: switchSummary },
  { kind: "tab_switches", severity: "high", rule: "tab_switches>15", crossed: (c) => switches(c) > 15, summary: switchSummary },
  {
    kind: "tab_switches",
    severity: "high",
    rule: "tab_switches>=auto_submit",
    // The server submits at this many tab_hidden (proctoring.ts): the same count, so the submission always has a case.
    crossed: (c, x) => {
      const limit = x.policy?.tabSwitchAutoSubmitAfter ?? null;
      return limit !== null && n(c, "tab_hidden") >= limit;
    },
    summary: (c) => `Left the tab ${n(c, "tab_hidden")} times, up to the contest's limit`,
  },
  {
    kind: "fullscreen_exits",
    severity: "warn",
    rule: "fullscreen_exits>3",
    crossed: (c) => n(c, "fullscreen_exit.counted") > 3,
    summary: (c) => `Left full screen ${n(c, "fullscreen_exit.counted")} times`,
  },
  {
    kind: "fullscreen_exits",
    severity: "high",
    rule: "fullscreen_exits>=auto_submit",
    crossed: (c, x) => {
      const limit = x.policy?.fullscreen?.autoSubmitAfter ?? null;
      return limit !== null && n(c, "fullscreen_exit.counted") >= limit;
    },
    summary: (c) => `Left full screen ${n(c, "fullscreen_exit.counted")} times, up to the contest's limit`,
  },
  {
    kind: "paste_outside",
    severity: "warn",
    rule: "paste_outside",
    crossed: (c, x) => n(c, "paste_blocked") >= 3 || (x.policy?.clipboard !== "block_outside" && n(c, "large_paste") >= 1),
    summary: (c) => `Pastes from outside the page: ${n(c, "paste_blocked")} refused, ${n(c, "large_paste")} large`,
  },
  {
    kind: "typing",
    severity: "warn",
    rule: "typing_burst>=2",
    crossed: (c) => n(c, "typing_burst") >= 2,
    summary: (c) => `Code arrived faster than typing ${n(c, "typing_burst")} times, without a paste`,
  },
  {
    kind: "devtools",
    severity: "warn",
    rule: "devtools",
    crossed: (c) => n(c, "devtools") >= 1 || n(c, "devtools_key") >= 3,
    summary: (c) => `Developer tools: seen open ${n(c, "devtools")} times, their keys pressed ${n(c, "devtools_key")} times`,
  },
  { kind: "no_face", severity: "warn", rule: "no_face>1min", crossed: (c) => away(c, "no_face") > MIN, summary: (c) => `No face on camera for ${minutes(away(c, "no_face"))}` },
  { kind: "no_face", severity: "high", rule: "no_face>5min", crossed: (c) => away(c, "no_face") > 5 * MIN, summary: (c) => `No face on camera for ${minutes(away(c, "no_face"))}` },
  { kind: "many_faces", severity: "high", rule: "many_faces>=1", crossed: (c) => n(c, "many_faces") >= 1, summary: (c) => `More than one face on camera, ${n(c, "many_faces")} times` },
  {
    kind: "face_turned",
    severity: "warn",
    rule: "face_turned>3min",
    crossed: (c) => away(c, "face_turned") > 3 * MIN,
    summary: (c) => `Face turned away for ${minutes(away(c, "face_turned"))}`,
  },
  {
    kind: "face_check",
    severity: "warn",
    rule: "face_check_unavailable>2min",
    crossed: (c, x) => x.policy?.faceCheck === true && faceCheckAway(c) > 2 * MIN,
    summary: (c) => `The face check could not run for ${minutes(faceCheckAway(c))}`,
  },
  {
    kind: "camera",
    severity: "warn",
    rule: "camera_off>2min",
    crossed: (c) => cameraAway(c) > 2 * MIN,
    summary: (c) => `Camera off or covered for ${minutes(cameraAway(c))}`,
  },
  {
    kind: "camera",
    severity: "high",
    rule: "camera_faked",
    crossed: (c) => n(c, "virtual_camera", "frozen_camera") >= 1,
    summary: (c) => `A virtual camera seen ${n(c, "virtual_camera")} times; the same picture again and again ${n(c, "frozen_camera")} times`,
  },
  {
    kind: "screen_share",
    severity: "warn",
    rule: "screen_share_off>=1",
    crossed: (c) => n(c, "screen_share_off", "screen_missing") >= 1,
    summary: (c) => `Screen sharing stopped ${n(c, "screen_share_off")} times; screen pictures missing ${n(c, "screen_missing")} times`,
  },
  {
    kind: "screen_share",
    severity: "high",
    rule: "screen_share_off>2min",
    crossed: (c) => away(c, "screen_share_off", "screen_missing") > 2 * MIN,
    summary: (c) => `The screen not shared for ${minutes(away(c, "screen_share_off", "screen_missing"))}`,
  },
  { kind: "second_screen", severity: "high", rule: "second_screen>=1", crossed: (c) => n(c, "second_screen") >= 1, summary: (c) => `A second screen connected ${n(c, "second_screen")} times` },
  { kind: "voice", severity: "warn", rule: "voice>=3", crossed: (c) => n(c, "voice") >= 3, summary: (c) => `Speech or noise heard ${n(c, "voice")} times` },
  {
    kind: "sessions",
    severity: "warn",
    rule: "sessions",
    crossed: (c) => n(c, "session_takeover") >= 2 || (n(c, "device_changed") >= 1 && n(c, "network_changed") >= 1),
    summary: (c) => `Taken over on another device ${n(c, "session_takeover")} times; device changed ${n(c, "device_changed")}, network changed ${n(c, "network_changed")}`,
  },
  {
    kind: "sessions",
    severity: "high",
    rule: "device_cloned>=1",
    crossed: (c) => n(c, "device_cloned") >= 1,
    summary: (c) => `The same session used from two places by turns, ${n(c, "device_cloned")} times`,
  },
  {
    kind: "third_eye",
    severity: "warn",
    rule: "third_eye_lost>3min",
    crossed: (c) => away(c, "third_eye_lost") > 3 * MIN,
    summary: (c) => `The phone camera sent nothing for ${minutes(away(c, "third_eye_lost"))}`,
  },
  {
    kind: "offline",
    severity: "warn",
    rule: "offline>5min",
    crossed: (c) => away(c, "offline.server") > 5 * MIN,
    summary: (c) => `Not heard from for ${minutes(away(c, "offline.server"))}`,
  },
  {
    kind: "late_entry",
    severity: "warn",
    rule: "late_entry+shared",
    crossed: (c, x) => n(c, "late_entry") >= 1 && x.lateEntryShared === true,
    summary: () => "Came in late, sharing a network or a solution with someone who came in earlier",
  },
  {
    kind: "identity",
    severity: "high",
    rule: "identity",
    crossed: (_, x) => x.identity === "rejected" || (x.policy?.identity === true && x.identity === "not_taken"),
    summary: (_, x) => (x.identity === "rejected" ? "The identity check was not confirmed by a reviewer" : "The identity photos asked for were not taken"),
  },
  {
    kind: "proxy",
    severity: "warn",
    rule: "proxy_origin",
    crossed: (_, x) => x.proxy?.sameOriginWithOtherSignal === true,
    summary: () => "The same address and browser as another registration, with another signal",
  },
  {
    kind: "proxy",
    severity: "high",
    rule: "proxy_photo",
    crossed: (_, x) => x.proxy?.samePhoto === true,
    summary: () => "The same photo as in another attempt",
  },
];

/**
 * The rules an attempt's counts cross at `now` (ms, the server's: the live run's time, or the attempt's end once it
 * ended): one hit per kind, the high one where both are crossed. A span still open counts up to `now`.
 */
export function evaluateRules(counts: EventCounts, context: RuleContext, now: number): readonly RuleHit[] {
  const count = (key: string): CountSoFar => {
    const c = Object.hasOwn(counts, key) ? counts[key]! : NO_COUNT;
    const open = c.openSince === null ? 0 : Math.min(Math.max(0, now - c.openSince), MAX_SPAN_MS);
    return { n: c.n, awayMs: c.awayMs + open };
  };
  const hits = new Map<IntegrityKind, RuleHit>();
  for (const r of INTEGRITY_RULES) {
    if (!r.crossed(count, context)) continue;
    const before = hits.get(r.kind);
    if (before !== undefined && before.severity === "high") continue;
    hits.set(r.kind, { kind: r.kind, severity: r.severity, rule: r.rule, summary: r.summary(count, context) });
  }
  return [...hits.values()];
}

// --- a case's journey -------------------------------------------------------------------------------------------------------

/**
 * clear / confirm: a reviewer's decision on an open case. countersign / dispute: a second reviewer agrees, or sends it
 * back open. appeal: the learner, once told. uphold / overturn: the appeal heard. expire: the system clears a case its
 * evidence outlived.
 */
export type CaseAction = "clear" | "confirm" | "countersign" | "dispute" | "appeal" | "uphold" | "overturn" | "expire";

/** Where a case stands, as far as its next step goes. */
export interface CaseFacts {
  readonly state: CaseState;
  readonly countersigned: boolean;
  readonly notified: boolean;
}

/** The state an action takes a case to; null when the action is not open to it now. */
export function nextCaseState(from: CaseFacts, action: CaseAction): CaseState | null {
  switch (action) {
    case "clear":
    case "expire":
      return from.state === "open" ? "cleared" : null;
    case "confirm":
      return from.state === "open" ? "confirmed" : null;
    case "countersign":
      return from.state === "confirmed" && !from.countersigned ? "confirmed" : null;
    case "dispute":
      return from.state === "confirmed" && !from.countersigned ? "open" : null;
    case "appeal":
      return from.state === "confirmed" && from.countersigned && from.notified ? "appealed" : null;
    case "uphold":
      return from.state === "appealed" ? "upheld" : null;
    case "overturn":
      return from.state === "appealed" ? "overturned" : null;
  }
}

/** A decision a countersigner disagreed with: who made it, who disagreed (the case's history; store CaseHistoryEntry). */
export interface DisputedDecision {
  readonly decidedBy: string;
  readonly disputedBy: string;
}

/** Who decided a case so far: the decision standing now, its countersign, and every decision disputed before it. */
export interface CaseDeciders {
  readonly decidedBy: string | null;
  readonly countersignedBy: string | null;
  readonly history: readonly DisputedDecision[];
}

/** A step a person takes on a case: decide an open one (clear or confirm), countersign a confirmed one, hear its appeal. */
export type ReviewStep = "decide" | "countersign" | "appeal";

/**
 * Why this person may not take this step on this case, under the organisation's number of reviewers (1-3); null when
 * they may. The store keeps the record; this is the one place that says who may act, so the service asks it every time.
 *
 * - 3: a case sent back open by a dispute is decided by someone who has neither decided it nor disputed it before (a
 *   third reviewer looks, §5.10); the countersigner is not the decider; the appeal is heard by neither of them.
 * - 2: the one whose decision was just disputed does not simply decide again; the countersigner is not the decider;
 *   the appeal is not heard by the decider.
 * - 1: anyone may take every step (a single review, {@link isSingleReview}), but an appeal is not decided within
 *   {@link SINGLE_REVIEW_APPEAL_WAIT_MS} of being made.
 */
export function reviewRefusal(
  step: ReviewStep,
  by: string,
  deciders: CaseDeciders,
  minReviewers: number,
  appeal: { readonly filedAt: number; readonly now: number } | null = null,
): "same_person" | "too_soon" | null {
  switch (step) {
    case "decide": {
      const latest = deciders.history.at(-1);
      if (minReviewers >= 3 && deciders.history.some((d) => d.decidedBy === by || d.disputedBy === by)) return "same_person";
      if (minReviewers === 2 && latest !== undefined && latest.decidedBy === by) return "same_person";
      return null;
    }
    case "countersign":
      return minReviewers >= 2 && by === deciders.decidedBy ? "same_person" : null;
    case "appeal":
      if (minReviewers >= 3 && (by === deciders.decidedBy || by === deciders.countersignedBy)) return "same_person";
      if (minReviewers === 2 && by === deciders.decidedBy) return "same_person";
      if (minReviewers <= 1 && appeal !== null && appeal.now - appeal.filedAt < SINGLE_REVIEW_APPEAL_WAIT_MS) return "too_soon";
      return null;
  }
}

/** One person decided and countersigned it: shown as a single review, to staff, to the learner and on any public record. */
export const isSingleReview = (deciders: Pick<CaseDeciders, "decidedBy" | "countersignedBy">): boolean => deciders.decidedBy !== null && deciders.decidedBy === deciders.countersignedBy;

/** A case as far as being public goes. Times in milliseconds; null: not yet. */
export interface PublicFacts {
  readonly state: CaseState;
  readonly countersignedAt: number | null;
  readonly notifiedAt: number | null;
  readonly finalAt: number | null;
  /** The contest is rated; an unrated contest's cases are never public. */
  readonly rated: boolean;
}

/** Whether a case may be shown on a public record: confirmed (or upheld on appeal), countersigned, told, final, rated. */
export const publicEligible = (c: PublicFacts, now: number): boolean =>
  c.rated &&
  (c.state === "confirmed" || c.state === "upheld") &&
  c.countersignedAt !== null &&
  c.notifiedAt !== null &&
  c.finalAt !== null &&
  c.finalAt <= now;
