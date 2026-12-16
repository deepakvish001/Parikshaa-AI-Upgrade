import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Ban, BadgeCheck, BadgeX, KeyRound } from "lucide-react";
import { Dialog } from "@parikshaa/brand/ui";
import { ConsoleError, type ConsoleClient, type WhoAmI } from "../api.ts";
import type { ContestGroup, Contest, ContestState, ProctoringPreset } from "../contest-api.ts";
import type { ExamProblem, ProctoringPolicy } from "@parikshaa/core/browser";
import { Banner } from "./kit.tsx";

/**
 * The small pieces every contest page shares (docs/learn/CONTEST.md §3.3; lane C4): who may do what, the words for
 * states and signals, times in IST, the gate, the reason dialog, a photo, the checklist and the pager.
 *
 * The section's entry (Contests.tsx) re-exports all of it, and the pages loaded after the section (the wizard, the
 * wall, review) take it from there: each of them then loads the section's chunk anyway, so the bundler (Rolldown) keeps
 * this module in that chunk rather than splitting it into one of its own. The section's own static parts (the candidate
 * drawer, the results) import it here directly.
 */

/**
 * Core's contest rules (core/src/contest.ts presets, the policy and group checks; integrity.ts's single-review wait),
 * handed to the wizard and review as a prop.
 *
 * Copied here rather than imported: with the section's pages in chunks below the section's own, the bundler (Rolldown)
 * splits the console's kit, its client and the brand's UI out of the console's entry as soon as any contest chunk imports
 * a value from @parikshaa/core (measured, 8 Dec 2026), which would leave a dozen new chunks without a budget. ContestKit.test.tsx holds
 * each copy equal to core's, so a change in core fails a test here rather than drifting. A later fix (core's contest
 * rules on an entry of their own, or the shell handing them down) replaces RULES and nothing else.
 */
export interface ContestRules {
  readonly presets: Readonly<Record<Exclude<ProctoringPreset, "custom">, ProctoringPolicy>>;
  readonly presetOf: (policy: ProctoringPolicy) => ProctoringPreset;
  readonly proctoringProblems: (policy: ProctoringPolicy) => readonly ExamProblem[];
  readonly groupProblems: (groups: readonly ContestGroup[], tests: number, points: number) => readonly ExamProblem[];
  readonly singleReviewAppealWaitMs: number;
}

const PRESETS: ContestRules["presets"] = {
  standard: {
    identity: false,
    snapshotEverySeconds: null,
    browserEvents: true,
    screenShare: false,
    audio: false,
    fullscreen: { enforce: true, autoSubmitAfter: null },
    clipboard: "record",
    blockKeys: true,
    devtools: true,
    faceCheck: false,
    screenSnapshotEverySeconds: null,
    singleDevice: true,
    thirdEye: null,
  },
  strict: {
    identity: true,
    snapshotEverySeconds: 60,
    browserEvents: true,
    screenShare: true,
    audio: true,
    fullscreen: { enforce: true, autoSubmitAfter: null },
    clipboard: "block_outside",
    blockKeys: true,
    devtools: true,
    faceCheck: true,
    screenSnapshotEverySeconds: 120,
    singleScreen: "flag",
    singleDevice: true,
    thirdEye: null,
  },
  maximum: {
    identity: true,
    snapshotEverySeconds: 30,
    browserEvents: true,
    screenShare: true,
    audio: true,
    fullscreen: { enforce: true, autoSubmitAfter: 5 },
    clipboard: "block_outside",
    blockKeys: true,
    devtools: true,
    faceCheck: true,
    screenSnapshotEverySeconds: 60,
    singleScreen: "require",
    singleDevice: true,
    thirdEye: { everySeconds: 30 },
  },
  classroom: {
    identity: false,
    snapshotEverySeconds: null,
    browserEvents: true,
    screenShare: false,
    audio: false,
    fullscreen: { enforce: true, autoSubmitAfter: 3 },
    clipboard: "block_outside",
    blockKeys: true,
    devtools: true,
    faceCheck: false,
    screenSnapshotEverySeconds: null,
    singleDevice: true,
    thirdEye: null,
    tabSwitchAutoSubmitAfter: 3,
    startPin: true,
    shuffle: true,
  },
};

/** Every field of a policy said, an absent one as what absent means: two policies alike are equal here (core settled). */
const settled = (p: ProctoringPolicy) => ({
  identity: p.identity,
  snapshotEverySeconds: p.snapshotEverySeconds,
  browserEvents: p.browserEvents,
  screenShare: p.screenShare ?? false,
  audio: p.audio ?? false,
  enforceFullscreen: p.fullscreen?.enforce ?? false,
  autoSubmitAfter: p.fullscreen?.autoSubmitAfter ?? null,
  clipboard: p.clipboard ?? "record",
  blockKeys: p.blockKeys ?? false,
  devtools: p.devtools ?? false,
  faceCheck: p.faceCheck ?? false,
  screenSnapshotEverySeconds: p.screenSnapshotEverySeconds ?? null,
  singleScreen: p.singleScreen ?? "none",
  singleDevice: p.singleDevice ?? false,
  thirdEyeEverySeconds: p.thirdEye?.everySeconds ?? null,
  tabSwitchAutoSubmitAfter: p.tabSwitchAutoSubmitAfter ?? null,
  startPin: p.startPin ?? false,
  shuffle: p.shuffle ?? false,
});

const sameProctoring = (a: ProctoringPolicy, b: ProctoringPolicy): boolean => {
  const x = settled(a);
  const y = settled(b);
  return (Object.keys(x) as (keyof typeof x)[]).every((key) => x[key] === y[key]);
};

const whole = (n: number, min: number, max: number) => Number.isInteger(n) && n >= min && n <= max;

export const RULES: ContestRules = {
  presets: PRESETS,
  presetOf: (policy) => (["standard", "strict", "maximum", "classroom"] as const).find((name) => sameProctoring(PRESETS[name], policy)) ?? "custom",
  proctoringProblems: (policy) => {
    const problems: ExamProblem[] = [];
    const at = (field: string, message: string) => problems.push({ path: `policy.proctoring.${field}`, message });
    const screen = policy.screenShare === true;
    const every = policy.screenSnapshotEverySeconds ?? null;
    if (every !== null && !screen) at("screenSnapshotEverySeconds", "Pictures of the screen need the screen shared.");
    else if (every !== null && !whole(every, 30, 900)) at("screenSnapshotEverySeconds", "Pictures of the screen are taken between every 30 seconds and every 15 minutes.");
    if (policy.singleScreen !== undefined && !screen) at("singleScreen", "A second screen is seen only while the screen is shared.");
    if (policy.faceCheck === true && policy.snapshotEverySeconds === null) at("faceCheck", "Checking the face needs the camera on throughout: take webcam photos too.");
    const exits = policy.fullscreen?.autoSubmitAfter ?? null;
    if (exits !== null && policy.fullscreen?.enforce !== true) at("fullscreen.autoSubmitAfter", "Submitting at exits from full screen needs full screen asked for.");
    else if (exits !== null && !whole(exits, 2, 20)) at("fullscreen.autoSubmitAfter", "Submit at between 2 and 20 exits from full screen.");
    const eye = policy.thirdEye ?? null;
    if (eye !== null && !whole(eye.everySeconds, 15, 300)) at("thirdEye.everySeconds", "The phone takes a photo between every 15 seconds and every 5 minutes.");
    const tabs = policy.tabSwitchAutoSubmitAfter ?? null;
    if (tabs !== null && policy.browserEvents !== true) at("tabSwitchAutoSubmitAfter", "Submitting at tab switches needs the browser recorded.");
    else if (tabs !== null && !whole(tabs, 2, 20)) at("tabSwitchAutoSubmitAfter", "Submit at between 2 and 20 tab switches.");
    return problems;
  },
  groupProblems: (groups, tests, points) => {
    const problems: ExamProblem[] = [];
    if (groups.length === 0) return problems;
    if (groups.length > 50) problems.push({ path: "groups", message: "At most 50 groups." });
    let after = 0;
    groups.forEach((g, i) => {
      const at = (field: string, message: string) => problems.push({ path: `groups.${i}.${field}`, message });
      const label = g.label.trim();
      if (label.length === 0 || label.length > 40) at("label", "A group's name is 1 to 40 characters.");
      if (!Number.isInteger(g.points) || g.points < 0) at("points", "A group's points are a whole number, 0 or more.");
      if (!Number.isInteger(g.from) || !Number.isInteger(g.to) || g.from < 1 || g.to < g.from || g.to > tests) {
        at("to", `A group is a range of the problem's tests, from 1 to ${tests}.`);
      } else if (g.from <= after) {
        at("from", "Groups follow one another in the tests' order, without sharing a test.");
      }
      if (Number.isInteger(g.to)) after = Math.max(after, g.to);
    });
    const sum = groups.reduce((n, g) => n + g.points, 0);
    if (sum !== points) problems.push({ path: "groups", message: `The groups' points add up to ${sum}; the problem is worth ${points}.` });
    return problems;
  },
  singleReviewAppealWaitMs: 24 * 60 * 60_000,
};

export type ContestTab = "overview" | "registrations" | "live" | "review" | "results" | "downloads";
export type ReviewTab = "similarity" | "integrity" | "identities" | "appeals";

// --- who may do what (CONTEST.md §5.1) -------------------------------------------------------------------------------

/** A step this account may take now; or once its address is confirmed; or once it uses two-step sign-in; or never. */
export type Allowed = "yes" | "email" | "two-step" | "sign-in-again" | "no";

export const allowedOf = (me: WhoAmI | undefined, permission: string): Allowed => {
  if (me === undefined) return "no";
  if (me.permissions.includes(permission)) return "yes";
  if ((me.waitingOnEmail ?? []).includes(permission)) return "email";
  if ((me.waitingOnTwoFactor ?? []).includes(permission)) return me.twoStepOn === true ? "sign-in-again" : "two-step";
  return "no";
};

/** What this account may do in a contest, by the permissions of CONTEST.md §5.1. */
export interface ContestCan {
  /** Who is signed in: a case's countersigner is not its decider. */
  readonly me: { readonly id: string; readonly name: string } | null;
  /** contest:read — the list, a contest, its registrations, board and judge. */
  readonly read: boolean;
  /** content:edit — a draft and its problems. */
  readonly edit: Allowed;
  /** content:read — a problem's tests, a reference run. */
  readonly readContent: boolean;
  /** content:publish — schedule, postpone, cancel, end, rejudge, publish results (a person, two-step). */
  readonly publish: Allowed;
  /** attempt:read — the live wall, a candidate's record and photos. */
  readonly watch: boolean;
  /** attempt:extend — warn, pause, extend, reopen, announce, answer, open a case. */
  readonly intervene: boolean;
  /** attempt:review — submissions' code, similarity, cases, the real address. */
  readonly review: boolean;
  /** attempt:void — void an attempt or a submission, disqualify. */
  readonly void: boolean;
  /** integrity:decide — a case's decision, countersign, appeal; a similarity pair's (two-step). */
  readonly decide: Allowed;
  /** contest:export — the board and the records (two-step). */
  readonly export: Allowed;
  /** contest:export_evidence — photos, events, addresses, code, reports (two-step). */
  readonly evidence: Allowed;
  /** org:manage — how many people a case takes. */
  readonly manageOrg: boolean;
}

export function canOf(me: WhoAmI | undefined): ContestCan {
  const has = (p: string) => me?.permissions.includes(p) ?? false;
  return {
    me: me === undefined ? null : { id: me.id, name: me.name },
    read: has("contest:read"),
    edit: allowedOf(me, "content:edit"),
    readContent: has("content:read"),
    publish: allowedOf(me, "content:publish"),
    watch: has("attempt:read"),
    intervene: has("attempt:extend"),
    review: has("attempt:review"),
    void: has("attempt:void"),
    decide: allowedOf(me, "integrity:decide"),
    export: allowedOf(me, "contest:export"),
    evidence: allowedOf(me, "contest:export_evidence"),
    manageOrg: has("org:manage"),
  };
}

export const waitsOnTwoStep = (a: Allowed) => a === "two-step" || a === "sign-in-again";
/** The role that may, named when a step is not this role's (two at most, DESIGN-SYSTEM §1). */
export const NEEDS = {
  edit: "Content editor or Owner",
  publish: "Content reviewer or Owner",
  decide: "Reviewer or Owner",
  export: "Content reviewer, Reviewer or Owner",
  evidence: "Reviewer or Owner",
  identity: "Reviewer or Owner",
} as const;
export const TWO_STEP = "Needs two-step sign-in";

/**
 * Whether this account records if a candidate's identity photos match their account (§2.4). Results wait on these
 * decisions (409 identities_pending), so they are a reviewer's, never an invigilator's (§2.3), and taken like a case's
 * decision, with two-step sign-in: on a contest's attempt POST /attempts/:id/identity/review asks integrity:decide.
 */
export function identityDecider(can: ContestCan): Allowed {
  return can.decide;
}

/** Why the identity decision is not on the page for this account, in place of it: so nobody looks for it in vain. */
export function IdentityWho({ can }: { readonly can: ContestCan }) {
  const may = identityDecider(can);
  if (may === "yes") return null;
  const why = waitsOnTwoStep(may) ? TWO_STEP : may === "email" ? "Needs a confirmed email address" : `Needs: ${NEEDS.identity}`;
  return (
    <p className="notice small ct-identity-who">
      Recording whether the photos match: {why}.{may === "no" ? " Anyone who can open this may look." : ""}
    </p>
  );
}

/**
 * A button for a step that may wait on the account: it works when allowed; otherwise it stays where it is, switched
 * off, with a key and "Needs two-step sign-in" (the role may, the second factor is missing), a letter (the address
 * waits) or a lock and the role that may. The reason is part of the button's name, after its words.
 */
export function Gate({ allowed, needs, children, className, type = "button", ...button }: { readonly allowed: Allowed; readonly needs: string; readonly children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  if (allowed === "yes") {
    return (
      <button type={type} className={className} {...button}>
        {children}
      </button>
    );
  }
  const why = waitsOnTwoStep(allowed) ? TWO_STEP : allowed === "email" ? "Needs a confirmed email address" : `Needs: ${needs}`;
  const title =
    allowed === "two-step"
      ? `${TWO_STEP}: turn it on in Account settings`
      : allowed === "sign-in-again"
        ? `${TWO_STEP}: sign in again with a code from your authenticator app`
        : allowed === "email"
          ? `${why}: open the link we sent to it`
          : why;
  const Icon = waitsOnTwoStep(allowed) ? KeyRound : Ban;
  return (
    <button type={type} className={[className, "gated", waitsOnTwoStep(allowed) ? "two-step" : null].filter(Boolean).join(" ")} disabled title={title}>
      <Icon aria-hidden="true" />
      {children}
      <span className="visually-hidden">. {why}</span>
    </button>
  );
}

// --- words and times ------------------------------------------------------------------------------------------------

export const STATE_WORDS: Readonly<Record<ContestState, string>> = {
  draft: "Draft",
  scheduled: "Scheduled",
  live: "Live",
  ended: "Ended",
  reviewing: "In review",
  published: "Results out",
  cancelled: "Cancelled",
};
const STATE_TONE: Readonly<Record<ContestState, string>> = {
  draft: "",
  scheduled: " info",
  live: " live",
  ended: " attention",
  reviewing: " attention",
  published: " ok",
  cancelled: " bad",
};

export function ContestStateBadge({ state, paused = false }: { state: ContestState; paused?: boolean }) {
  return <span className={`pill contest-state${paused && state === "live" ? " attention" : STATE_TONE[state]}`}>{paused && state === "live" ? "Paused" : STATE_WORDS[state]}</span>;
}

export const PRESET_WORDS: Readonly<Record<ProctoringPreset, string>> = {
  standard: "Standard",
  strict: "Strict",
  maximum: "Maximum",
  classroom: "Classroom",
  custom: "Custom",
};
/** What a level asks of a candidate, in a few words (§0). */
export const PRESET_LINES: Readonly<Record<ProctoringPreset, string>> = {
  standard: "No camera: full screen, tabs, pastes and keys recorded, one device",
  strict: "Camera, photo ID, face check, the whole screen shared, outside pastes refused",
  maximum: "Strict, and a phone on the desk as a second camera",
  classroom: "One room, no camera: start PIN, one device, full screen, MCQs shuffled, submitted at 3 tab switches",
  custom: "Changed from a level, field by field",
};

const IST = "Asia/Kolkata";
const formats = {
  datetime: new Intl.DateTimeFormat("en-IN", { timeZone: IST, weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }),
  date: new Intl.DateTimeFormat("en-IN", { timeZone: IST, day: "numeric", month: "short", year: "numeric" }),
  time: new Intl.DateTimeFormat("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit", second: "2-digit" }),
  clock: new Intl.DateTimeFormat("en-IN", { timeZone: IST, hour: "numeric", minute: "2-digit" }),
} as const;

/** A time as staff in India read it: "Sun, 10 Jan, 10:00 am", "10:42:05 am"; always IST, said once nearby. */
export const ist = (iso: string | null | undefined, style: keyof typeof formats = "datetime"): string =>
  iso === null || iso === undefined || Number.isNaN(Date.parse(iso)) ? "—" : formats[style].format(new Date(iso));

export const minutesBetween = (from: string, to: string): number => Math.round((Date.parse(to) - Date.parse(from)) / 60_000);

/** "2 h 30 min", "45 min". */
export const lengthOf = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h === 0 ? `${m} min` : m === 0 ? `${h} h` : `${h} h ${m} min`;
};

/** "just now", "2 min ago", "3 h ago", "4 days ago" (as the console's kit says it, kept here so this chunk asks nothing more of the console's entry). */
export function ago(iso: string, now: number = Date.now()): string {
  const minutes = Math.round(Math.max(0, now - Date.parse(iso)) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return hours < 24 ? `${hours} h ago` : `${Math.round(hours / 24)} days ago`;
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;

/** What each proctoring event is, in a reviewer's words (§6.2): observations, never findings. */
export const EVENT_WORDS: Readonly<Record<string, string>> = {
  tab_hidden: "Left the tab",
  tab_visible: "Back to the tab",
  blur: "Window lost focus",
  focus: "Window back in focus",
  fullscreen_exit: "Left full screen",
  fullscreen_return: "Back in full screen",
  resize: "Window resized in full screen",
  copy: "Copied",
  paste: "Pasted",
  copy_blocked: "Copy refused",
  paste_blocked: "Paste from outside refused",
  large_paste: "Large paste",
  drop_blocked: "Drop refused",
  right_click: "Right-click refused",
  print_screen: "Print Screen key",
  key_blocked: "Key refused",
  devtools: "Developer tools seem open",
  devtools_key: "Developer tools key",
  camera_off: "Camera stopped",
  camera_on: "Camera back",
  camera_blocked: "Camera dark or covered",
  virtual_camera: "Virtual camera",
  frozen_camera: "Same camera picture again",
  no_face: "No face seen",
  many_faces: "More than one face",
  face_turned: "Face turned away",
  face_back: "Face back",
  face_check_unavailable: "Face check not running",
  screen_share_off: "Stopped sharing the screen",
  screen_share_on: "Shared the screen again",
  screen_missing: "Screen pictures stopped",
  second_screen: "Second screen connected",
  voice: "Talking or noise heard",
  session_takeover: "Taken over by another device",
  device_changed: "Device changed",
  device_cloned: "Same session from two places",
  network_changed: "Network changed",
  offline: "Offline",
  online: "Back online",
  third_eye_paired: "Phone camera joined",
  third_eye_lost: "Phone camera lost",
  third_eye_back: "Phone camera back",
  auto_submit: "Submitted automatically",
  warning_ack: "Read a warning",
  late_entry: "Entered after the start",
  typing_burst: "Much code at once without a paste",
  code_run: "Ran code",
  judge_budget_spent: "Judge time used up",
};

export const SOURCE_WORDS = { page: "Contest page", phone: "Phone", server: "Server" } as const;

/** What a refusal says to a person: the server's words where it gave them. */
const FAILURES: Readonly<Record<string, string>> = {
  two_factor_required: "This needs two-step sign-in. Turn it on in Account settings, or sign in again with a code.",
  email_unverified: "Confirm your email address first: open the link we sent to it.",
  forbidden: "Your role cannot do this.",
  stale: "Someone else changed this contest since you opened it. Load it again, then make your change.",
  not_built: "This part of the server is not ready yet.",
  rate_limited: "Too many at once. Wait a moment and try again.",
};
export function failureText(error: unknown): string {
  if (error instanceof ConsoleError) return error.detail ?? FAILURES[error.code] ?? `That did not work (${error.code}).`;
  return error instanceof Error ? error.message : "That did not work.";
}

// --- a reason, given before acting -----------------------------------------------------------------------------------

/**
 * Every step that changes a contest or a candidate's record is given a reason first, kept with the record and in the
 * audit log. A step that cannot be undone (void, end now, disqualify) has its confirm button in the danger colour.
 */
export function ReasonDialog({
  title,
  intro,
  confirm,
  danger = false,
  minReason = 3,
  maxReason = 500,
  minutes,
  placeholder,
  children,
  onSubmit,
  onClose,
}: {
  title: string;
  intro?: ReactNode;
  confirm: string;
  danger?: boolean;
  minReason?: number;
  maxReason?: number;
  minutes?: { readonly label: string; readonly min: number; readonly max: number; readonly initial: number };
  placeholder?: string;
  children?: ReactNode;
  onSubmit: (reason: string, minutes: number) => Promise<unknown>;
  onClose: () => void;
}) {
  const [reason, setReason] = useState("");
  const [count, setCount] = useState(String(minutes?.initial ?? 0));
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const first = useRef<HTMLInputElement>(null);
  const reasonField = useRef<HTMLTextAreaElement>(null);
  const n = Number(count);
  const minutesOk = minutes === undefined || (Number.isInteger(n) && n >= minutes.min && n <= minutes.max);
  const reasonOk = reason.trim().length >= minReason;
  return (
    <Dialog label={title} onClose={onClose} initialFocus={minutes === undefined ? reasonField : first} dismissable={!sending}>
      <form
        aria-label={title}
        onSubmit={async (event) => {
          event.preventDefault();
          if (!minutesOk || !reasonOk) return;
          setSending(true);
          setError(null);
          try {
            await onSubmit(reason.trim(), n);
            onClose();
          } catch (failure) {
            setError(failureText(failure));
            setSending(false);
          }
        }}
      >
        <h2 className="dialog-title">{title}</h2>
        {intro === undefined ? null : <div className="notice">{intro}</div>}
        {children}
        {minutes === undefined ? null : (
          <div className="field">
            <label htmlFor="ct-reason-minutes">{minutes.label}</label>
            <input ref={first} id="ct-reason-minutes" inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} aria-invalid={!minutesOk} aria-describedby="ct-reason-minutes-note" />
            <p id="ct-reason-minutes-note" className={minutesOk ? "notice small" : "error"}>
              Between {minutes.min} and {minutes.max} minutes.
            </p>
          </div>
        )}
        <div className="field">
          <label htmlFor="ct-reason">Reason</label>
          <textarea
            ref={reasonField}
            id="ct-reason"
            value={reason}
            maxLength={maxReason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={placeholder}
            aria-describedby="ct-reason-note"
          />
          <p id="ct-reason-note" className="notice small">
            {minReason > 0 ? `At least ${minReason} characters. ` : ""}Kept with the record and in the audit log, with your name.
          </p>
        </div>
        {error === null ? null : (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="quiet" onClick={onClose} disabled={sending}>
            Cancel
          </button>
          <button type="submit" className={danger ? "danger" : undefined} disabled={sending || !minutesOk || !reasonOk}>
            {confirm}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

// --- photos -------------------------------------------------------------------------------------------------------------

/**
 * A proctoring photo, fetched with the session when it scrolls near the screen (a wall of 24 tiles asks for what is
 * seen, not all of it), and let go when it leaves the page. The server lets it be cached for five minutes.
 */
export function Photo({ client, attemptId, mediaId, alt, className, eager = false }: { client: ConsoleClient; attemptId: string; mediaId: string; alt: string; className?: string; eager?: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(eager || typeof IntersectionObserver === "undefined");
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (near || box.current === null) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          watcher.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return;
    let live = true;
    let made: string | null = null;
    setFailed(false);
    client
      .photoUrl(attemptId, mediaId)
      .then((u) => {
        if (live) {
          made = u;
          setUrl(u);
        } else URL.revokeObjectURL(u);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
      if (made !== null) URL.revokeObjectURL(made);
    };
  }, [near, client, attemptId, mediaId]);
  return (
    <span ref={box} className={`ct-photo${className === undefined ? "" : ` ${className}`}`}>
      {failed ? <span className="notice small">Photo unavailable</span> : url === null ? <span className="ct-photo-wait" aria-hidden="true" /> : <img src={url} alt={alt} />}
    </span>
  );
}

export function Checklist({ items }: { items: Contest["checklist"] }) {
  if (items.length === 0) return <p className="notice">The server lists what scheduling needs once the contest is saved.</p>;
  return (
    <ul className="ct-checklist">
      {items.map((i) => (
        <li key={i.item} className={i.ok ? "ok" : "todo"}>
          {i.ok ? <BadgeCheck aria-hidden="true" /> : <BadgeX aria-hidden="true" />}
          <span className="visually-hidden">{i.ok ? "Done: " : "To do: "}</span>
          {i.message}
        </li>
      ))}
    </ul>
  );
}

/** Why scheduling was refused, in words to act on: what is missing, item by item, or the notice, or the reviewers. */
export function ScheduleRefusal({ error, minReviewers }: { error: Error; minReviewers: number }) {
  if (error instanceof ConsoleError && error.code === "not_ready")
    return (
      <Banner tone="danger" title="Not ready to schedule">
        <ul>
          {(error.problems.length === 0 ? [{ path: "", message: failureText(error) }] : error.problems).map((p) => (
            <li key={`${p.path}:${p.message}`}>{p.message}</li>
          ))}
        </ul>
      </Banner>
    );
  if (error instanceof ConsoleError && error.code === "privacy_notice_missing")
    return (
      <Banner tone="danger" title="Your organisation has no privacy notice">
        Candidates agree to the notice before they enter. Write it in Settings → Privacy, then schedule.
      </Banner>
    );
  if (error instanceof ConsoleError && error.code === "reviewers_missing")
    return (
      <Banner tone="danger" title="Not enough people to decide cases">
        A rated contest needs {plural(minReviewers, "person", "people")} who may decide integrity cases (Owner or Reviewer, with two-step sign-in on). Add them in Settings → Staff,
        or change how many a case takes under Review.
      </Banner>
    );
  return (
    <Banner tone="danger" title="That did not work">
      {failureText(error)}
    </Banner>
  );
}

/** Earlier and later pages of a long list. */
export function Pager({ page, more, onPage }: { page: number; more: boolean; onPage: (page: number) => void }) {
  if (page === 1 && !more) return null;
  return (
    <nav className="row ct-pager" aria-label="Pages">
      <button type="button" className="secondary" disabled={page === 1} onClick={() => onPage(page - 1)}>
        Earlier
      </button>
      <span className="notice small">Page {page}</span>
      <button type="button" className="secondary" disabled={!more} onClick={() => onPage(page + 1)}>
        Later
      </button>
    </nav>
  );
}
