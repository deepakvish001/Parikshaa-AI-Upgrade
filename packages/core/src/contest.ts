import type { ProctoringPolicy } from "./domain.js";
import type { ExamProblem } from "./validate.js";

/**
 * A proctored coding contest's vocabulary (docs/learn/CONTEST.md §1.1, §2.5, §4.2, §6.1; lane C0a).
 *
 * A contest is an exam in contest mode (`ExamPolicy.mode = "contest"`) with a row of its own (exam_contests, migration
 * 0091) for what an exam does not hold: when it starts, how it is scored, who may take it. What is here is pure, and
 * the same on the server and in the browser: the presets of proctoring and how to tell which one a policy is, which
 * exits from full screen count, the names a scoreboard may show, who a contest is open to, and a judge's verdicts.
 *
 * Everything proctoring records is an observation for a person to weigh, never a finding (integrity.ts): nothing here
 * decides anyone's result, and no setting here makes cheating impossible. It makes trying it harder, and records it.
 */

// --- a contest's life ---------------------------------------------------------------------------------------------

export const CONTEST_STATES = ["draft", "scheduled", "live", "ended", "reviewing", "published", "cancelled"] as const;
export type ContestState = (typeof CONTEST_STATES)[number];

/**
 * Where a contest may go from each state (§2.5). The service adds the conditions: back to draft only with nobody
 * registered, live at `starts_at`, ended after the last attempt's deadline (extensions included), cancelled only
 * before it starts.
 */
export const CONTEST_MOVES: Readonly<Record<ContestState, readonly ContestState[]>> = {
  draft: ["scheduled", "cancelled"],
  scheduled: ["draft", "live", "cancelled"],
  live: ["ended"],
  ended: ["reviewing"],
  reviewing: ["published"],
  published: [],
  cancelled: [],
};

export const canMoveContest = (from: ContestState, to: ContestState): boolean => CONTEST_MOVES[from].includes(to);

/** ICPC: problems solved, then penalty minutes. IOI: points, by groups of tests or by the share passed. */
export type ContestScoring = "icpc" | "ioi";
/** When learners see the final board: as it happens, once it ends, or once staff publish it after review. */
export type ResultsVisibility = "live" | "after_end" | "after_review";
/**
 * What a Submit tells a candidate of the hidden tests: the first that failed (its number only), every test's verdict
 * letter, or nothing of them (only the samples'). Never a hidden test's input, output, time or memory (§5.5).
 */
export type FeedbackMode = "first_failure" | "all_verdicts" | "samples_only";
/** Unlisted: reached by its link only. */
export type ContestVisibility = "listed" | "unlisted";

/** A problem's id in a contest's exam: fresh and random, never the practice problem's slug (§5.7). */
export const CONTEST_QUESTION_ID = /^q_[A-Za-z0-9_-]{22}$/;

/** How often a contest page reports in (§6.7), and how long a device may be silent before another may take over (§5.9). */
export const BEAT_EVERY_MS = 15_000;
export const LOCK_STALE_MS = 45_000;
/** The header every attempt request of a contest page carries: its device id, of this tab (§5.9). */
export const DEVICE_HEADER = "x-parikshaa-device";

// --- proctoring presets (§6.1) ---------------------------------------------------------------------------------------

export const PROCTORING_PRESET_NAMES = ["standard", "strict", "maximum", "classroom"] as const;
export type ProctoringPreset = (typeof PROCTORING_PRESET_NAMES)[number] | "custom";
export const DEFAULT_PRESET: Exclude<ProctoringPreset, "custom"> = "strict";

/**
 * The three presets, every field said (§6.1). An admin starts from one and may change any field; the contest is then
 * "custom" ({@link presetOf}).
 *
 * - Standard: no camera. Full screen asked for, tabs, copies and pastes recorded, keys blocked, one device.
 * - Strict: and the camera (photo ID, a photo a minute, the face checked on the device), the whole screen shared with a
 *   picture every two minutes, pastes from outside refused, sound heard.
 * - Maximum: photos twice as often, the contest submitted at the fifth exit from full screen, a second screen keeps it
 *   from starting, and a phone on the desk as a second camera.
 * - Classroom: students in one room, no camera or microphone. The invigilator's start PIN, one device, full screen,
 *   outside pastes refused, keys blocked, questions shuffled, and the contest submitted at the third exit from full
 *   screen or the third tab switch. Pair it with the room's network (lab networks) so it is taken from the room only.
 */
export const PROCTORING_PRESETS: Readonly<Record<Exclude<ProctoringPreset, "custom">, ProctoringPolicy>> = {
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

/** Every field of a policy said, an absent one as what absent means (off, none, "record"): two policies alike are equal here. */
function settled(p: ProctoringPolicy) {
  return {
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
  };
}

/** Whether two policies ask the same of a candidate, however each was written. */
export function sameProctoring(a: ProctoringPolicy, b: ProctoringPolicy): boolean {
  const x = settled(a);
  const y = settled(b);
  return (Object.keys(x) as (keyof typeof x)[]).every((k) => x[k] === y[k]);
}

/** The preset a policy is, field for field; "custom" when any field differs from all three. */
export function presetOf(policy: ProctoringPolicy): ProctoringPreset {
  return PROCTORING_PRESET_NAMES.find((name) => sameProctoring(PROCTORING_PRESETS[name], policy)) ?? "custom";
}

/**
 * What does not fit together in a contest's proctoring, by the path the wizard shows it at. Empty: it is whole. (The
 * webcam's interval is checked with the rest of the exam, validate.ts.)
 */
export function proctoringProblems(policy: ProctoringPolicy): readonly ExamProblem[] {
  const problems: ExamProblem[] = [];
  const at = (field: string, message: string) => problems.push({ path: `policy.proctoring.${field}`, message });
  const whole = (n: number, min: number, max: number) => Number.isInteger(n) && n >= min && n <= max;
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
}

// --- full screen (§6.3) ---------------------------------------------------------------------------------------------

/** An event as the page sends it and the server keeps it: its kind, and the small detail with it. */
export interface ProctorEventLike {
  readonly kind: string;
  readonly detail?: Readonly<Record<string, unknown>> | null;
}

/**
 * Whether an exit from full screen counts towards `fullscreen.autoSubmitAfter` and the rules: every exit, except one
 * the page expected (a screen-share picker or a permission prompt leaves full screen by itself; the page says so with
 * `detail.expected: true`). The page and the server count by this same rule; the event is kept either way.
 */
export const countedExit = (event: ProctorEventLike): boolean => event.kind === "fullscreen_exit" && event.detail?.["expected"] !== true;

// --- the names on a scoreboard (§2.1 step 2) ------------------------------------------------------------------------------

export const DISPLAY_NAME_MIN = 2;
export const DISPLAY_NAME_MAX = 40;
/** At most this many combining marks on one letter: enough for any Indian script (ड़ें: a nukta, a vowel sign, a bindu). */
export const DISPLAY_NAME_MARKS = 3;
const DISPLAY_NAME = /^[\p{L}\p{M}\p{N} ._-]+$/u;
/** Characters that draw nothing (soft hyphen, fillers, joiners, direction marks, variation selectors...). */
const INVISIBLE = /\p{Default_Ignorable_Code_Point}/u;
/** A combining mark on nothing (the start, a space, a dot), or more than {@link DISPLAY_NAME_MARKS} (3) on one letter. */
const LOOSE_MARKS = /(?:^|[^\p{L}\p{N}\p{M}])\p{M}|\p{M}{4,}/u;
const LATIN = /\p{Script=Latin}/u;
const LOOKALIKE_SCRIPTS = /[\p{Script=Cyrillic}\p{Script=Greek}]/u;

/** A name as a scoreboard keeps it: composed (NFC), so two names that look the same are the same text. */
export const normalDisplayName = (name: string): string => name.normalize("NFC");

/**
 * Why a name may not be shown on a scoreboard; null when it may. The service passes it through
 * {@link normalDisplayName} first and stores that. Letters of any script, digits, spaces, ".", "-" and "_", 2 to 40 of
 * them, with a letter or digit, nothing around it, composed (NFC). That leaves out every control, direction, zero-width
 * and other invisible character, stacks of accents, and Latin mixed with Cyrillic or Greek (a Cyrillic "о" in
 * "tourist"), so no name can turn the board's text around, look blank, or pass for another's. Migration 0092 holds
 * the length, the spaces around, NFC and the invisible characters too.
 */
export function displayNameProblem(name: string): string | null {
  if (name !== normalDisplayName(name)) return "A name is kept in its composed form (NFC).";
  const length = [...name].length;
  if (length < DISPLAY_NAME_MIN || length > DISPLAY_NAME_MAX) return `A name is ${DISPLAY_NAME_MIN} to ${DISPLAY_NAME_MAX} characters.`;
  if (name !== name.trim()) return "A name does not start or end with a space.";
  if (!DISPLAY_NAME.test(name)) return "A name has letters, digits, spaces, '.', '-' and '_' only.";
  if (INVISIBLE.test(name)) return "A name has no invisible characters.";
  if (LOOSE_MARKS.test(name)) return `A name's accents sit on a letter, at most ${DISPLAY_NAME_MARKS} on each.`;
  if (!/[\p{L}\p{N}]/u.test(name)) return "A name has a letter or a digit.";
  if (LATIN.test(name) && LOOKALIKE_SCRIPTS.test(name)) return "A name does not mix Latin letters with Cyrillic or Greek ones.";
  return null;
}

// --- who may take it ---------------------------------------------------------------------------------------------------

/** Who a contest is open to: anyone signed in, addresses at some domains, a list of addresses, or a class's members. */
export type EligibilityRule =
  | { readonly kind: "open" }
  | { readonly kind: "domains"; readonly domains: readonly string[] }
  | { readonly kind: "list"; readonly emails: readonly string[] }
  | { readonly kind: "class"; readonly classId: string };

export type EligibilityKind = EligibilityRule["kind"];

/** A learner, as far as eligibility goes. */
export interface Eligible {
  readonly email: string;
  readonly classIds: readonly string[];
}

const domainOf = (email: string): string => email.slice(email.lastIndexOf("@") + 1).trim().toLowerCase();

/**
 * Why a learner may take the contest, as a registration keeps it ('open', 'domain:<domain>', 'list',
 * 'class:<id>'); null when they may not. A domain is the address's own, exactly (no subdomains); addresses compare
 * without case. The rule's lists stay with staff: a learner is told only whether they may (§4.1).
 */
export function eligibilityOf(rule: EligibilityRule, who: Eligible): string | null {
  switch (rule.kind) {
    case "open":
      return "open";
    case "domains": {
      const domain = domainOf(who.email);
      return rule.domains.some((d) => d.trim().replace(/^@/, "").toLowerCase() === domain) ? `domain:${domain}` : null;
    }
    case "list": {
      const email = who.email.trim().toLowerCase();
      return rule.emails.some((e) => e.trim().toLowerCase() === email) ? "list" : null;
    }
    case "class":
      return who.classIds.includes(rule.classId) ? `class:${rule.classId}` : null;
  }
}

// --- IOI groups --------------------------------------------------------------------------------------------------------

/** A group of tests scored together in IOI: all of `from`-`to` (1-based, in the tests' order) pass, or no points. */
export interface ContestGroup {
  readonly label: string;
  readonly points: number;
  readonly from: number;
  readonly to: number;
}

export const MAX_GROUPS = 50;

/** What is wrong with a problem's groups, for its `tests` tests and `points` points; empty when nothing is. */
export function groupProblems(groups: readonly ContestGroup[], tests: number, points: number): readonly ExamProblem[] {
  const problems: ExamProblem[] = [];
  if (groups.length === 0) return problems;
  if (groups.length > MAX_GROUPS) problems.push({ path: "groups", message: `At most ${MAX_GROUPS} groups.` });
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
}

// --- the judge's verdicts (§5.5) -----------------------------------------------------------------------------------------

export const VERDICTS = [
  "pending",
  "accepted",
  "partial",
  "wrong_answer",
  "time_limit",
  "memory_limit",
  "runtime_error",
  "compile_error",
  "judge_error",
] as const;
/** A submission's verdict, as contest_submissions keeps it. */
export type VerdictCode = (typeof VERDICTS)[number];

/** One test's status, as the runner gives it (runner execute.ts TestStatus). */
export type TestStatusName = "passed" | "wrong_answer" | "time_limit" | "memory_limit" | "runtime_error" | "output_limit" | "checker_error";

/** One test's verdict as a letter: Accepted, Wrong, Time, Memory, Runtime, Error (the problem's checker, not the candidate). */
export type VerdictChar = "A" | "W" | "T" | "M" | "R" | "E";

const CHAR_OF: Readonly<Record<TestStatusName, VerdictChar>> = {
  passed: "A",
  wrong_answer: "W",
  time_limit: "T",
  memory_limit: "M",
  runtime_error: "R",
  // Too much output: the program misbehaved, as a crash does.
  output_limit: "R",
  checker_error: "E",
};

export const verdictChar = (status: TestStatusName): VerdictChar => CHAR_OF[status];

const VERDICT_OF_FAILURE: Readonly<Record<Exclude<TestStatusName, "passed" | "checker_error">, VerdictCode>> = {
  wrong_answer: "wrong_answer",
  time_limit: "time_limit",
  memory_limit: "memory_limit",
  runtime_error: "runtime_error",
  output_limit: "runtime_error",
};

/**
 * A submission's verdict from its tests (§5.5). `statuses` are the tests that ran, in order; `total` how many the
 * problem has. Accepted only when every one of them ran and passed; a judge that stopped with tests left and no
 * failure ran out of its time (`wallMs`), which is the program's: time_limit. With `partialCredit` (IOI), some
 * passed is partial. A checker's failure is the problem's, never the candidate's: judge_error.
 */
export function verdictOf(run: { readonly compiled: boolean; readonly statuses: readonly TestStatusName[]; readonly total: number }, partialCredit: boolean): VerdictCode {
  if (!run.compiled) return "compile_error";
  if (run.statuses.length === 0 || run.statuses.includes("checker_error")) return "judge_error";
  const failed = run.statuses.find((s) => s !== "passed") as Exclude<TestStatusName, "passed" | "checker_error"> | undefined;
  if (failed === undefined && run.statuses.length >= run.total) return "accepted";
  if (partialCredit && run.statuses.includes("passed")) return "partial";
  return failed === undefined ? "time_limit" : VERDICT_OF_FAILURE[failed];
}

// --- proctoring events (§6.2; migration 0093) -------------------------------------------------------------------------------

/**
 * Every kind of proctoring event the database takes (migration 0093): the ten every exam's page could report before
 * contests (migrations 0011, 0059), then a contest's (§6.2). One literal array, so a client that does not use it
 * does not carry it (a spread of two arrays is kept by the bundler).
 */
export const PROCTOR_EVENT_KINDS = [
  // Before contests.
  "tab_hidden",
  "fullscreen_exit",
  "copy",
  "paste",
  "camera_off",
  "camera_on",
  "screen_share_off",
  "screen_share_on",
  "second_screen",
  "voice",
  // A contest's (§6.2).
  "tab_visible",
  "blur",
  "focus",
  "fullscreen_return",
  "resize",
  "paste_blocked",
  "copy_blocked",
  "large_paste",
  "drop_blocked",
  "right_click",
  "print_screen",
  "key_blocked",
  "devtools",
  "devtools_key",
  "no_face",
  "many_faces",
  "face_turned",
  "face_back",
  "camera_blocked",
  "virtual_camera",
  "face_check_unavailable",
  "session_takeover",
  "device_changed",
  "device_cloned",
  "network_changed",
  "offline",
  "online",
  "third_eye_paired",
  "third_eye_lost",
  "third_eye_back",
  "auto_submit",
  "warning_ack",
  "screen_missing",
  "frozen_camera",
  "late_entry",
  "typing_burst",
  "code_run",
  "judge_budget_spent",
] as const;
/** A kind of proctoring event the database takes (migration 0093). */
export type ProctorEventKindName = (typeof PROCTOR_EVENT_KINDS)[number];

/** Where an event came from: the contest page, the phone, or the server's own observation. */
export type ProctorEventSource = "page" | "phone" | "server";

/**
 * What only the server observes (§5.4): a page or a phone sending one of these is refused. They are the checks a
 * changed browser cannot quiet: beats that stopped, photos that stopped, the same photo again, code that came too fast.
 */
export const SERVER_ONLY_EVENTS: ReadonlySet<ProctorEventKindName> = new Set([
  "session_takeover",
  "device_changed",
  "device_cloned",
  "network_changed",
  "third_eye_paired",
  "third_eye_lost",
  "third_eye_back",
  "screen_missing",
  "frozen_camera",
  "late_entry",
  "typing_burst",
  "code_run",
  "judge_budget_spent",
]);

/**
 * The three events a phone may send, and the kind each is kept as (with source 'phone'; §5.2 #79). They count under
 * their own keys (`tab_hidden.phone`, integrity.ts counterKeyOf): a phone going to the background is not the laptop
 * leaving its tab, and no laptop rule reads them.
 */
export const PHONE_EVENTS: Readonly<Record<"phone_camera_off" | "phone_camera_on" | "phone_backgrounded", ProctorEventKindName>> = {
  phone_camera_off: "camera_off",
  phone_camera_on: "camera_on",
  phone_backgrounded: "tab_hidden",
};

/** Sent at once rather than with the next batch (§6.2). */
export const URGENT_EVENTS: ReadonlySet<ProctorEventKindName> = new Set(["many_faces", "devtools", "screen_share_off", "fullscreen_exit", "virtual_camera"]);

/** Every kind of proctoring photo the database takes (migration 0093): the webcam's, the screen's, the phone's. */
export type MediaKindName = "selfie" | "id" | "snapshot" | "screen" | "phone" | "room";
