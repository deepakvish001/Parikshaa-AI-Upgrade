import { countedExit, type ProctorEventSource } from "./contest.js";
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
 * {@link counterUpdatesOf} says, the same on every server. Every time is the server's.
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

/** One kind's count for an attempt: how many, and for how long in all. */
export interface EventCount {
  readonly n: number;
  readonly awayMs: number;
}
/** An attempt's counts, by kind (an event's own, or a derived one: `fullscreen_exit.counted`, `blur.long`, `offline.server`). */
export type EventCounts = Readonly<Record<string, EventCount>>;

/** What one event adds to one count. */
export interface CounterUpdate {
  readonly key: string;
  readonly n: number;
  readonly awayMs: number;
}

/** An event, as counted. */
export interface CountedEvent {
  readonly kind: string;
  readonly source?: ProctorEventSource;
  readonly detail?: Readonly<Record<string, unknown>> | null;
}

/**
 * The event that ends a span says how long it lasted (`detail.awayMs`, or the server's `gapMs`), and the span's time
 * is counted on the kind that began it: back in the tab is time the tab was hidden.
 */
const SPAN_BEGUN_BY: Readonly<Record<string, string>> = {
  tab_visible: "tab_hidden",
  focus: "blur",
  fullscreen_return: "fullscreen_exit",
  face_back: "no_face",
  camera_on: "camera_off",
  screen_share_on: "screen_share_off",
  online: "offline",
  third_eye_back: "third_eye_lost",
};

/** A window away for longer than this counts as switching away (§5.10); a moment's blur (an OS popup) does not. */
export const LONG_BLUR_MS = 2_000;
/** No span is longer than a contest can be. */
const MAX_SPAN_MS = 12 * 60 * 60_000;

const durationOf = (detail: CountedEvent["detail"]): number => {
  const value = detail?.["awayMs"] ?? detail?.["gapMs"];
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.min(Math.round(value), MAX_SPAN_MS) : 0;
};

/**
 * What one event adds to an attempt's counts: one to its own kind; the time it reports to the kind whose span it ends
 * (a `face_back` from a turned face, `detail.from: "face_turned"`, to that); and the derived counts the rules read: a
 * counted exit from full screen ({@link countedExit}), a window away longer than {@link LONG_BLUR_MS}, and the
 * server's own offline time (a beat gap), which the offline rule reads rather than the page's.
 */
export function counterUpdatesOf(event: CountedEvent): readonly CounterUpdate[] {
  const out = new Map<string, { n: number; awayMs: number }>();
  const add = (key: string, n: number, awayMs: number) => {
    const now = out.get(key) ?? { n: 0, awayMs: 0 };
    out.set(key, { n: now.n + n, awayMs: now.awayMs + awayMs });
  };
  add(event.kind, 1, 0);
  const ms = durationOf(event.detail);
  if (ms > 0) {
    const from = event.detail?.["from"];
    const begun = event.kind === "face_back" && from === "face_turned" ? "face_turned" : (SPAN_BEGUN_BY[event.kind] ?? event.kind);
    add(begun, 0, ms);
    if (begun === "offline" && event.source === "server") add("offline.server", event.kind === "offline" ? 1 : 0, ms);
  } else if (event.kind === "offline" && event.source === "server") {
    add("offline.server", 1, 0);
  }
  if (countedExit(event)) add("fullscreen_exit.counted", 1, 0);
  if (event.kind === "focus" && ms > LONG_BLUR_MS) add("blur.long", 1, 0);
  return [...out].map(([key, v]) => ({ key, n: v.n, awayMs: v.awayMs }));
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

export interface IntegrityRule {
  readonly kind: IntegrityKind;
  readonly severity: CaseSeverity;
  readonly rule: string;
  readonly crossed: (count: (key: string) => EventCount, context: RuleContext) => boolean;
  readonly summary: (count: (key: string) => EventCount, context: RuleContext) => string;
}

const MIN = 60_000;
const minutes = (ms: number) => `${Math.round(ms / 6_000) / 10} min`;
const n = (c: (key: string) => EventCount, ...keys: string[]) => keys.reduce((sum, k) => sum + c(k).n, 0);
const away = (c: (key: string) => EventCount, ...keys: string[]) => keys.reduce((sum, k) => sum + c(k).awayMs, 0);
const switches = (c: (key: string) => EventCount) => n(c, "tab_hidden", "blur.long");
const switchSummary = (c: (key: string) => EventCount) => `Left the tab or the window ${switches(c)} times`;

/**
 * The rules, in one place (§5.10, HV §6's thresholds). A kind may have a warn rule and a high one; an attempt crossing
 * both gets one case, high ({@link evaluateRules}). Similarity cases are opened by a reviewer from a pair, manual ones
 * by a person: no rule opens those.
 */
export const INTEGRITY_RULES: readonly IntegrityRule[] = [
  { kind: "tab_switches", severity: "warn", rule: "tab_switches>5", crossed: (c) => switches(c) > 5, summary: switchSummary },
  { kind: "tab_switches", severity: "high", rule: "tab_switches>15", crossed: (c) => switches(c) > 15, summary: switchSummary },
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
    crossed: (c, x) => x.policy?.faceCheck === true && away(c, "face_check_unavailable") > 2 * MIN,
    summary: (c) => `The face check could not run for ${minutes(away(c, "face_check_unavailable"))}`,
  },
  {
    kind: "camera",
    severity: "warn",
    rule: "camera_off>2min",
    crossed: (c) => away(c, "camera_off", "camera_blocked") > 2 * MIN,
    summary: (c) => `Camera off or covered for ${minutes(away(c, "camera_off", "camera_blocked"))}`,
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

const ZERO: EventCount = { n: 0, awayMs: 0 };

/** The rules an attempt's counts cross: one hit per kind, the high one where both are crossed. */
export function evaluateRules(counts: EventCounts, context: RuleContext): readonly RuleHit[] {
  const count = (key: string): EventCount => (Object.hasOwn(counts, key) ? counts[key]! : ZERO);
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

/** Who decided a case so far. */
export interface CaseDeciders {
  readonly decidedBy: string | null;
  readonly countersignedBy: string | null;
}

/**
 * Why this person may not take this step on this case, under the organisation's number of reviewers (1-3); null when
 * they may. 3: the countersigner is not the decider, and the appeal is heard by neither. 2: the countersigner is not
 * the decider, and the appeal is not heard by the decider. 1: anyone, but an appeal is not decided within
 * {@link SINGLE_REVIEW_APPEAL_WAIT_MS} of being made.
 */
export function reviewRefusal(
  step: "countersign" | "appeal",
  by: string,
  deciders: CaseDeciders,
  minReviewers: number,
  appeal: { readonly filedAt: number; readonly now: number } | null = null,
): "same_person" | "too_soon" | null {
  if (step === "countersign") return minReviewers >= 2 && by === deciders.decidedBy ? "same_person" : null;
  if (minReviewers >= 3 && (by === deciders.decidedBy || by === deciders.countersignedBy)) return "same_person";
  if (minReviewers === 2 && by === deciders.decidedBy) return "same_person";
  if (minReviewers <= 1 && appeal !== null && appeal.now - appeal.filedAt < SINGLE_REVIEW_APPEAL_WAIT_MS) return "too_soon";
  return null;
}

/** One person decided and countersigned it: shown as a single review, to staff, to the learner and on any public record. */
export const isSingleReview = (deciders: CaseDeciders): boolean => deciders.decidedBy !== null && deciders.decidedBy === deciders.countersignedBy;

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
