import { createHash } from "node:crypto";
import {
  type OrgId,
  LARGE_PASTE,
  PROCTOR_EVENT_KINDS,
  SERVER_ONLY_EVENTS,
  examId as toExamId,
  foldAttempt,
  watchedAsContest,
  orgId as toOrgId,
  type AttemptId,
  type Exam,
  type ExamEvent,
  type ProctorEventKindName,
  type ProctoringPolicy,
  type TimelineOp,
} from "@parikshaa/core";
import {
  AppendRefused,
  NoDataKey,
  staffScope,
  candidateScope,
  type AddedEvents,
  type AddEventOptions,
  type EventLimits,
  type LedgerStore,
  type MediaRecord,
  type NewProctorEvent,
  type ProctorEvent,
  type ProctorEventDetail,
  type ProctorEventKind,
  type ProctorStore,
} from "@parikshaa/store";
import { contestReadRule, PEOPLE_RUN_CONTESTS } from "./contest-access.js";
import { ContestError } from "./contest-errors.js";
import { AttemptError, Forbidden, type CandidateAccess, type ExamService } from "./service.js";
import { can, refusalOf, type Actor } from "./staff-auth.js";

/**
 * Camera proctoring (ROADMAP §14), for an exam whose author turns it on.
 *
 * Each optional per exam: an identity check (a photo of the candidate and of
 * their photo ID before they begin, which a person compares and decides on,
 * on the record), a webcam photo every so often while they answer, what the
 * browser reports (the tab hidden, full screen left, a copy or a paste, the
 * camera stopping), and, in secure mode, the whole screen shared throughout
 * (sharing stopping or a second screen connecting is recorded) and speech or
 * noise heard. No sound is ever captured. The screen is not either, except in
 * a proctored contest that asks for it (Strict, Maximum: docs/learn/CONTEST.md
 * §6.5, its notice says so): then a picture of the shared screen is taken at
 * its interval and when the page is left.
 *
 * A contest's page reports more (§6.2), each event with a small detail and its
 * own clock's time, which is kept as detail only: every event is timed by the
 * server on arrival. Each is counted for the integrity rules, past any cap on
 * the rows kept (§5.3). What only the server can observe (a beat that did not
 * come, photos that stopped, the same photo again, code that came too fast) it
 * records itself, and a page may never send those.
 *
 * None of it decides anything. A photo, a switched tab, a camera that went
 * dark are reasons for a person to look; they never fail anyone by
 * themselves, and they never reach the grade. Everything is personal data:
 * sealed under the attempt's key, and erased with the rest of the attempt.
 */

/** JPEG or PNG, and no bigger than a webcam frame needs to be. */
const MAX_IDENTITY_BYTES = 600_000;
const MAX_SNAPSHOT_BYTES = 250_000;
/** A picture of the shared screen (§5.3): a JPEG of 300 KB at most. */
const MAX_SCREEN_BYTES = 300_000;
/** Photos taken for an event, beyond those of the interval (§5.3). */
const EVENT_PHOTOS = 60;

/** A kind a page may send: every kind but those only the server observes. */
export type PageEventKind = Exclude<ProctorEventKindName, "session_takeover" | "device_changed" | "device_cloned" | "network_changed" | "third_eye_paired" | "third_eye_lost" | "third_eye_back" | "screen_missing" | "frozen_camera" | "late_entry" | "typing_burst" | "code_run" | "judge_budget_spent">;

const browser = (p: ProctoringPolicy) => p.browserEvents;
const fullscreen = (p: ProctoringPolicy) => p.browserEvents || p.fullscreen?.enforce === true;
const keys = (p: ProctoringPolicy) => p.blockKeys === true;
const face = (p: ProctoringPolicy) => p.faceCheck === true;
const camera = (p: ProctoringPolicy) => p.identity || p.snapshotEverySeconds !== null;
const always = () => true;

/** Which policy setting lets the page report each kind of event (§5.4). The camera's own come with any camera use. */
const EVENT_NEEDS: Readonly<Record<PageEventKind, (p: ProctoringPolicy) => boolean>> = {
  tab_hidden: browser,
  fullscreen_exit: fullscreen,
  copy: browser,
  paste: browser,
  camera_off: always,
  camera_on: always,
  screen_share_off: (p) => p.screenShare === true,
  screen_share_on: (p) => p.screenShare === true,
  second_screen: (p) => p.screenShare === true,
  voice: (p) => p.audio === true,
  // A contest's (§6.2).
  tab_visible: browser,
  blur: browser,
  focus: browser,
  copy_blocked: browser,
  paste_blocked: browser,
  large_paste: browser,
  drop_blocked: browser,
  fullscreen_return: fullscreen,
  resize: fullscreen,
  right_click: keys,
  print_screen: keys,
  key_blocked: keys,
  devtools_key: keys,
  devtools: (p) => p.devtools === true,
  no_face: face,
  many_faces: face,
  face_turned: face,
  face_back: face,
  camera_blocked: face,
  face_check_unavailable: face,
  virtual_camera: camera,
  offline: always,
  online: always,
  warning_ack: always,
  auto_submit: (p) => (p.fullscreen?.autoSubmitAfter ?? null) !== null || (p.tabSwitchAutoSubmitAfter ?? null) !== null,
};

/**
 * How many rows of each kind an attempt keeps (§5.3); past it the event is still counted. The kinds a page sends
 * often get more room; one that is rare and serious keeps every row a contest could honestly have.
 */
const EVENT_CAPS: Readonly<Partial<Record<ProctorEventKind, number>>> = {
  blur: 2_000,
  focus: 2_000,
  tab_hidden: 1_000,
  tab_visible: 1_000,
  resize: 300,
  right_click: 300,
  key_blocked: 300,
  devtools_key: 300,
  print_screen: 300,
  drop_blocked: 300,
  many_faces: 500,
  no_face: 500,
  face_back: 1_000,
  face_turned: 500,
};
const DEFAULT_EVENT_CAP = 500;
/**
 * All kinds together, rows kept per attempt from the page, and from the phone, each (§5.3). The server's own
 * observations are held only by their kinds' caps: a page that filled its share cannot keep them from being rows.
 */
export const MAX_EVENT_ROWS = 10_000;
export const EVENT_LIMITS: EventLimits = { perKind: (kind) => EVENT_CAPS[kind] ?? DEFAULT_EVENT_CAP, total: MAX_EVENT_ROWS };

/** A page's clock this far from the server's is noted on the event (`detail.skew`, ms): a reviewer sees it (§6.7). */
export const SKEW_NOTED_MS = 60_000;
/** An event's detail as a page may send it (§5.4): a flat object of a few small facts. */
const DETAIL_MAX_KEYS = 8;
const DETAIL_MAX_STRING = 80;
const DETAIL_KEY = /^[A-Za-z][A-Za-z0-9_]{0,31}$/;
/** What the server writes into a detail itself: a page's own are dropped. */
const SERVER_DETAIL = new Set(["clientAt", "skew"]);

/** One event as a page sends it: the kind alone (every exam's page), or with its clock and detail (a contest's). */
export type PageEvent = string | { readonly kind: string; readonly clientAt?: number | undefined; readonly detail?: Readonly<Record<string, unknown>> | undefined };

/** Code arriving this fast without a paste is a signal (§6.2): so many characters within {@link TYPING_WINDOW_MS}. */
export const TYPING_BURST_CHARS = 80;
export const TYPING_WINDOW_MS = 1_000;

/** How long what the service read of an attempt stays good: a batch of events every 5 s does not reload its ledger each time. */
const OPEN_KEEP_MS = 5_000;
/** An exam is frozen once sat: how long its definition is kept. */
const EXAM_KEEP_MS = 60_000;

/** A detail as a page sent it, checked: a flat object, at most 8 keys, strings of at most 80 characters (§5.4). */
function pageDetail(detail: Readonly<Record<string, unknown>> | undefined): Record<string, string | number | boolean | null> {
  if (detail === undefined) return {};
  if (typeof detail !== "object" || detail === null || Array.isArray(detail)) throw new AttemptError("invalid_proctoring", "An event's detail is an object");
  const entries = Object.entries(detail).filter(([k]) => !SERVER_DETAIL.has(k));
  if (entries.length > DETAIL_MAX_KEYS) throw new AttemptError("invalid_proctoring", `An event's detail has at most ${DETAIL_MAX_KEYS} facts`);
  const out: Record<string, string | number | boolean | null> = {};
  for (const [k, v] of entries) {
    if (!DETAIL_KEY.test(k)) throw new AttemptError("invalid_proctoring", `Not a detail's name: ${k.slice(0, 40)}`);
    if (typeof v === "string") {
      if (v.length > DETAIL_MAX_STRING) throw new AttemptError("invalid_proctoring", `A detail's text is at most ${DETAIL_MAX_STRING} characters`);
      out[k] = v;
    } else if ((typeof v === "number" && Number.isFinite(v)) || typeof v === "boolean" || v === null) {
      out[k] = v;
    } else {
      throw new AttemptError("invalid_proctoring", "A detail holds text, numbers, true or false: nothing nested");
    }
  }
  return out;
}

/**
 * The longest run of typing within {@link TYPING_WINDOW_MS} of one batch of editor changes, with no paste in it (§6.2):
 * characters inserted one keystroke at a time at a rate no person types. A whole-text reset (the editor loaded) and
 * a paste are not typing. Null when none reaches {@link TYPING_BURST_CHARS}.
 */
export function typingBurst(ops: readonly TimelineOp[]): { readonly chars: number; readonly ms: number } | null {
  const typed = ops.filter((o) => o.reset !== true && Number.isFinite(o.t)).sort((a, b) => a.t - b.t);
  let best: { chars: number; ms: number } | null = null;
  let start = 0;
  let chars = 0;
  let pastes = 0;
  for (let end = 0; end < typed.length; end++) {
    const op = typed[end]!;
    chars += op.paste === true ? 0 : op.ins.length;
    pastes += op.paste === true ? 1 : 0;
    while (op.t - typed[start]!.t > TYPING_WINDOW_MS) {
      const gone = typed[start]!;
      chars -= gone.paste === true ? 0 : gone.ins.length;
      pastes -= gone.paste === true ? 1 : 0;
      start++;
    }
    if (pastes === 0 && chars >= TYPING_BURST_CHARS && (best === null || chars > best.chars)) best = { chars, ms: Math.round(op.t - typed[start]!.t) };
  }
  return best;
}

/**
 * Whether the candidate must get a device working before the clock starts:
 * the camera for photos, the screen to share, or the microphone to listen.
 */
export const needsCamera = (policy: ProctoringPolicy | undefined | null): boolean =>
  policy !== undefined &&
  policy !== null &&
  (policy.identity || policy.snapshotEverySeconds !== null || policy.screenShare === true || policy.audio === true);

/** A photo that is not an image, or too large to be one from a webcam. */
function decodeImage(base64: string, max: number): Buffer {
  const image = Buffer.from(base64.replace(/^data:image\/(jpeg|png);base64,/, ""), "base64");
  const jpeg = image.length > 3 && image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff;
  const png = image.length > 8 && image.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (!jpeg && !png) throw new AttemptError("invalid_proctoring", "That is not a JPEG or PNG photo");
  if (image.length > max) throw new AttemptError("invalid_proctoring", `A photo may be at most ${Math.round(max / 1000)} KB`);
  return image;
}

/** What an invigilator reviewing one attempt sees. */
export interface ProctoringView {
  readonly examId: string;
  readonly policy: ProctoringPolicy | null;
  readonly identity: {
    readonly selfie: MediaRecord | null;
    readonly id: MediaRecord | null;
    readonly capturedAt: number | null;
    readonly review: { readonly outcome: "verified" | "rejected"; readonly reason: string; readonly decidedBy: string; readonly at: number } | null;
    /** The photos stored are the ones the ledger committed to. */
    readonly matchesLedger: boolean;
  };
  readonly snapshots: readonly MediaRecord[];
  readonly events: readonly ProctorEvent[];
}

/** How one code answer was written, for a reviewer to play back. */
export interface CodePlayback {
  readonly questionId: string;
  readonly ops: readonly TimelineOp[];
  /** Every paste, by when and how long. */
  readonly pastes: readonly { readonly t: number; readonly chars: number }[];
  /** Pastes of {@link LARGE_PASTE} characters or more: a signal to look, never a finding. */
  readonly largePastes: number;
}

/** Most an attempt may send of editor changes, all its code questions together. */
export const MAX_TIMELINE_BYTES = 4 * 1024 * 1024;

/** One row of the live view, for a proctored exam. */
export interface LiveProctoring {
  readonly identity: "not_taken" | "pending" | "verified" | "rejected";
  readonly snapshots: number;
  readonly lastSnapshotAt: number | null;
  readonly events: Readonly<Partial<Record<ProctorEventKind, number>>>;
}

/** What the service read of an attempt a candidate writes to: kept for {@link OPEN_KEEP_MS}. */
interface OpenAttempt {
  readonly policy: ProctoringPolicy;
  readonly startedAt: number;
  readonly expiresAt: number;
  readonly examId: string;
  /** Watched as a contest is: a proctored contest's attempt, or a job's test at one of the stricter levels. */
  readonly strict: boolean;
  readonly at: number;
}

export class ProctorService {
  readonly #o: {
    readonly store: LedgerStore;
    readonly proctor: ProctorStore;
    readonly exams: ExamService;
    readonly now: () => number;
  };
  readonly #open = new Map<string, OpenAttempt>();
  readonly #exams = new Map<string, { readonly exam: Exam | null; readonly at: number }>();
  readonly #examOf = new Map<string, string>();

  constructor(options: { store: LedgerStore; proctor: ProctorStore; exams: ExamService; now?: () => number }) {
    this.#o = { ...options, now: options.now ?? (() => Date.now()) };
  }

  /** The exam as stored (its policy's mode with it), kept a minute: an exam is frozen once anyone sits it. */
  async #exam(orgId: string, examId: string): Promise<Exam | null> {
    const kept = this.#exams.get(`${orgId}/${examId}`);
    const now = this.#o.now();
    if (kept !== undefined && now - kept.at < EXAM_KEEP_MS) return kept.exam;
    const exam = await this.#o.store.loadExam(staffScope(toOrgId(orgId)), toExamId(examId));
    this.#exams.set(`${orgId}/${examId}`, { exam, at: now });
    return exam;
  }

  /**
   * The exam's policy and where the attempt stands, for a candidate writing to it. For a contest's attempt (its token
   * names the exam) it is kept a few seconds, so the page's batches of events (every 5 s) and photos do not each load
   * its ledger: a write within those seconds of the attempt closing elsewhere is still taken (an observation, under the
   * same caps); {@link forget} drops it when the attempt closes here. Every other exam's is read each time, as before.
   */
  async #openFor(access: CandidateAccess & { readonly examId?: string; readonly strict?: boolean }): Promise<OpenAttempt> {
    const now = this.#o.now();
    const kept = this.#open.get(access.attemptId);
    const keeps = access.strict === true || (access.examId !== undefined && (await this.#exam(access.orgId, access.examId))?.policy.mode === "contest");
    if (keeps && kept !== undefined && now - kept.at < OPEN_KEEP_MS) {
      if (now > kept.expiresAt) throw new AttemptError("expired", "The attempt is past its window");
      return kept;
    }
    const state = await this.#o.exams.candidateState(access);
    if (state.state !== "in_progress") throw new AttemptError("invalid_state", "The attempt has closed");
    if (now > state.expiresAt) throw new AttemptError("expired", "The attempt is past its window");
    const policy = state.exam.proctoring;
    if (policy === null) throw new AttemptError("invalid_state", "This exam is not proctored");
    const exam = await this.#exam(access.orgId, state.exam.id);
    const open: OpenAttempt = { policy, startedAt: state.startedAt, expiresAt: state.expiresAt, examId: state.exam.id, strict: exam?.policy.mode === "contest" || watchedAsContest(state.exam.level), at: now };
    if (keeps) {
      if (this.#open.size > 50_000) this.#open.clear();
      this.#open.set(access.attemptId, open);
    }
    return open;
  }

  /** Drop what was kept of an attempt: it closed, or was given more time, here. */
  forget(attemptId: string): void {
    this.#open.delete(attemptId);
  }

  /**
   * A photo of `kind` is still within its cap (§5.3): twice as many as the interval allows, plus ten, and in a contest
   * 60 more taken for events, each counted apart. Counted in staff's scope (a candidate reads none of their photos
   * back, 0011); the attempt is the one its token names.
   */
  async #underCap(access: CandidateAccess, open: OpenAttempt, kind: "snapshot" | "screen", everySeconds: number, trigger: string | undefined, refusal: string): Promise<void> {
    const byEvent = open.strict && trigger?.startsWith("event:") === true;
    const allowed = byEvent ? EVENT_PHOTOS : Math.ceil((open.expiresAt - open.startedAt) / (everySeconds * 1000)) * 2 + 10;
    const taken = await this.#o.proctor.countMedia(staffScope(access.orgId), access.attemptId, kind, open.strict ? (byEvent ? "event" : "interval") : undefined);
    if (taken >= allowed) throw new AttemptError("too_many_runs", refusal);
  }

  // --- the candidate's side --------------------------------------------------

  /**
   * The photos of the candidate and their ID, before they begin. Once: the
   * ledger commits to both photos' SHA-256, so neither can be swapped later.
   */
  async captureIdentity(access: CandidateAccess, selfieBase64: string, idBase64: string): Promise<void> {
    const state = await this.#o.exams.candidateState(access);
    if (state.state !== "in_progress") throw new AttemptError("invalid_state", "The attempt has closed");
    if (this.#o.now() > state.expiresAt) throw new AttemptError("expired", "The attempt is past its window");
    const policy = state.exam.proctoring;
    if (policy === null) throw new AttemptError("invalid_state", "This exam is not proctored");
    if (!policy.identity) throw new AttemptError("invalid_state", "This exam does not check identity");
    // Checked before anything is stored; the ledger's guard is the backstop for a race.
    if (state.identityCaptured) throw new AttemptError("invalid_state", "The identity photos have already been taken");
    const selfie = decodeImage(selfieBase64, MAX_IDENTITY_BYTES);
    const id = decodeImage(idBase64, MAX_IDENTITY_BYTES);
    const scope = candidateScope(access.orgId, access.attemptId);
    const now = new Date(this.#o.now());
    try {
      const [s, i] = [await this.#o.proctor.addMedia(scope, access.attemptId, "selfie", selfie, now), await this.#o.proctor.addMedia(scope, access.attemptId, "id", id, now)];
      await this.#o.store.append(
        scope,
        access.attemptId,
        { type: "identity_captured", attemptId: access.attemptId, selfieSha256: s.sha256, idSha256: i.sha256 },
        { guard: identityGuard },
      );
    } catch (error) {
      if (error instanceof AppendRefused) throw new AttemptError("invalid_state", error.message);
      if (error instanceof NoDataKey) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
  }

  /**
   * A webcam photo, while the attempt is open: at the exam's interval, or (a contest's) for an event, such as no face
   * found, which `trigger` names. Capped at twice as many as the interval allows, and (a contest's) 60 more for events
   * (§5.3), so a page cannot fill the store; any other exam's photos all count against the interval's cap, whatever
   * they name. In a contest the first photo after the server saw the camera stop ends that span, and the same picture
   * three times running is recorded as frozen_camera.
   */
  async snapshot(access: CandidateAccess, imageBase64: string, options: { readonly trigger?: string; readonly eventId?: string } = {}): Promise<void> {
    const open = await this.#openFor(access);
    const { policy } = open;
    if (policy.snapshotEverySeconds === null) throw new AttemptError("invalid_state", "This exam takes no webcam photos");
    const image = decodeImage(imageBase64, MAX_SNAPSHOT_BYTES);
    const scope = candidateScope(access.orgId, access.attemptId);
    await this.#underCap(access, open, "snapshot", policy.snapshotEverySeconds, options.trigger, "More webcam photos than this exam takes");
    try {
      await this.#o.proctor.addMedia(scope, access.attemptId, "snapshot", image, new Date(this.#o.now()), {
        ...(options.trigger === undefined ? {} : { trigger: options.trigger }),
        ...(options.eventId === undefined ? {} : { eventId: options.eventId }),
      });
    } catch (error) {
      if (error instanceof NoDataKey) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
    if (!open.strict) return;
    await this.serverEvent(access.orgId, access.attemptId, "camera_on", null, { when: { key: "camera_off.server", open: true } });
    const recent = await this.#o.proctor.media(staffScope(access.orgId), access.attemptId, "snapshot", 4);
    const [a, b, c, d] = recent;
    if (a !== undefined && b !== undefined && c !== undefined && a.sha256 === b.sha256 && b.sha256 === c.sha256 && (d === undefined || d.sha256 !== c.sha256)) {
      await this.serverEvent(access.orgId, access.attemptId, "frozen_camera", { photos: 3, sha256: a.sha256.slice(0, 12) });
    }
  }

  /**
   * A picture of the shared screen (a contest's, §6.5): a JPEG of at most 300 KB, at the contest's interval or for an
   * event (`event:blur`, `event:second_screen`, `event:devtools`). Only when the contest shares the screen and takes
   * pictures of it; capped like the webcam's (§5.3).
   */
  async screenSnapshot(access: CandidateAccess, imageBase64: string, trigger: string, eventId?: string): Promise<void> {
    const open = await this.#openFor(access);
    const { policy } = open;
    const every = policy.screenSnapshotEverySeconds ?? null;
    if (policy.screenShare !== true || every === null) throw new AttemptError("invalid_state", "This exam takes no pictures of the screen");
    const image = decodeImage(imageBase64, MAX_SCREEN_BYTES);
    if (image[0] !== 0xff) throw new AttemptError("invalid_proctoring", "A picture of the screen is a JPEG");
    const scope = candidateScope(access.orgId, access.attemptId);
    await this.#underCap(access, open, "screen", every, trigger, "More pictures of the screen than this exam takes");
    try {
      await this.#o.proctor.addMedia(scope, access.attemptId, "screen", image, new Date(this.#o.now()), { trigger, ...(eventId === undefined ? {} : { eventId }) });
    } catch (error) {
      if (error instanceof NoDataKey) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
  }

  /**
   * What the browser reported. Timed by the server, which the candidate's clock cannot move: a contest page's own time
   * is kept as `detail.clientAt`, and `detail.skew` when the two are over a minute apart. Every event is counted for
   * the integrity rules; past its kind's cap only counted, not kept (§5.3). A kind only the server observes is refused
   * (400 server_only). With the contest's full-screen limit set, the exit that reaches it submits the attempt, as the
   * page would, recorded as auto_submit by the server and in the audit log: a person may reopen it.
   */
  async events(access: CandidateAccess, sent: readonly PageEvent[]): Promise<void> {
    const open = await this.#openFor(access);
    const { policy } = open;
    const at = this.#o.now();
    const events = sent.map((e) => {
      const raw = typeof e === "string" ? { kind: e } : e;
      const kind = raw.kind;
      if (SERVER_ONLY_EVENTS.has(kind as ProctorEventKindName)) throw new ContestError(400, "server_only", `Only the server records ${kind.replaceAll("_", " ")}`);
      if (!Object.hasOwn(EVENT_NEEDS, kind) || !(PROCTOR_EVENT_KINDS as readonly string[]).includes(kind)) throw new AttemptError("invalid_proctoring", `Not an event: ${kind.slice(0, 40)}`);
      if (!EVENT_NEEDS[kind as PageEventKind](policy)) throw new AttemptError("invalid_state", `This exam does not record ${kind.replaceAll("_", " ")}`);
      const detail: Record<string, string | number | boolean | null> = typeof e === "string" ? {} : pageDetail(raw.detail);
      const clientAt = typeof e === "string" ? undefined : e.clientAt;
      if (typeof clientAt === "number" && Number.isFinite(clientAt)) {
        detail["clientAt"] = Math.round(clientAt);
        if (Math.abs(at - clientAt) > SKEW_NOTED_MS) detail["skew"] = Math.round(at - clientAt);
      }
      return { kind: kind as ProctorEventKind, source: "page" as const, ...(Object.keys(detail).length === 0 ? {} : { detail: detail as ProctorEventDetail }) };
    });
    const added = await this.#o.proctor.addEvents(staffScope(access.orgId), access.attemptId, events, new Date(at), EVENT_LIMITS);
    const limit = policy.fullscreen?.autoSubmitAfter ?? null;
    const exits = added.counts["fullscreen_exit.counted"]?.n ?? 0;
    if (limit !== null && exits >= limit && events.some((e) => e.kind === "fullscreen_exit")) return this.#autoSubmit(access, limit, exits, events);
    // Tab or window switches (a classroom's rule): the switch that reaches the limit submits, the same way.
    const tabLimit = policy.tabSwitchAutoSubmitAfter ?? null;
    const switches = added.counts["tab_hidden"]?.n ?? 0;
    if (tabLimit !== null && switches >= tabLimit && events.some((e) => e.kind === "tab_hidden")) await this.#autoSubmit(access, tabLimit, switches, events, "tab_switches");
  }

  /** The exit (or tab switch) that reached the contest's limit: the attempt is submitted, as the page would have (§6.3). */
  async #autoSubmit(
    access: CandidateAccess,
    limit: number,
    exits: number,
    events: readonly { readonly kind: ProctorEventKind }[],
    reason: "fullscreen_exits" | "tab_switches" = "fullscreen_exits",
  ): Promise<void> {
    try {
      await this.#o.exams.submitAttempt(access);
    } catch (error) {
      // Submitted already (by the page itself, a moment before): nothing more to do.
      if (error instanceof AttemptError && error.code === "invalid_state") return;
      throw error;
    }
    this.forget(access.attemptId);
    if (!events.some((e) => e.kind === "auto_submit")) {
      await this.serverEvent(access.orgId, access.attemptId, "auto_submit", { reason, n: exits, limit });
    }
    // The system submitted it, no person: the same action as any submission, with its reason in the detail.
    await this.#o.store.appendAudit(staffScope(access.orgId), {
      actorKind: "system",
      actorId: null,
      action: "attempt.submitted",
      target: access.attemptId,
      detail: { auto: true, reason, ...(reason === "fullscreen_exits" ? { exits } : { switches: exits }), limit },
    });
  }

  /**
   * An event the server observed itself (§5.4): a beat that stopped, photos that stopped, code that came too fast, a
   * session taken over, a Run. Never from a page; timed now; counted like any other. With `when`, only if the span it
   * opens or ends is not open, or open (the server opens its own spans once). Returns the event's id, or null when it
   * was not added (`when`) or only counted (past its cap).
   */
  async serverEvent(
    orgId: string,
    attemptId: string,
    kind: ProctorEventKind,
    detail: ProctorEventDetail | null = null,
    options: Pick<AddEventOptions, "when"> & { readonly at?: number } = {},
  ): Promise<string | null> {
    return this.#o.proctor.addEvent(
      staffScope(toOrgId(orgId)),
      attemptId,
      kind,
      new Date(options.at ?? this.#o.now()),
      { source: "server", ...(detail === null ? {} : { detail }), ...(options.when === undefined ? {} : { when: options.when }) },
      EVENT_LIMITS,
    );
  }

  /** Several events the server observed at once, in one transaction (the sweep's). */
  serverEvents(orgId: string, attemptId: string, events: readonly Omit<NewProctorEvent, "source">[]): Promise<AddedEvents> {
    return this.#o.proctor.addEvents(
      staffScope(toOrgId(orgId)),
      attemptId,
      events.map((e) => ({ ...e, source: "server" as const })),
      new Date(this.#o.now()),
      EVENT_LIMITS,
    );
  }

  /**
   * A contest's Run (§5.4: one code_run each), for the timeline beside the photos: the problem's letter, the language,
   * and whether it compiled. Never the input or the output. The contest's own Run (C1a's) records it.
   */
  async codeRun(orgId: string, attemptId: string, run: { readonly letter: string; readonly language: string; readonly compiled: boolean }): Promise<void> {
    await this.serverEvent(orgId, attemptId, "code_run", { letter: run.letter.slice(0, 1), language: run.language.slice(0, 20), ok: run.compiled });
  }

  /**
   * A batch of a code question's editor changes (G4), for playback. Any exam
   * with code, proctored or not; only while the attempt is open; capped per
   * attempt so a client cannot fill the database. A contest's, before its start,
   * is refused the same way whatever the question (403 contest_not_started: no
   * question id is told apart from another); and code that arrives faster than
   * anyone types, with no paste, is recorded as typing_burst (§6.2).
   */
  async codeTimeline(access: CandidateAccess, questionId: string, ops: readonly TimelineOp[]): Promise<void> {
    const state = await this.#o.exams.candidateState(access);
    if (state.state !== "in_progress") throw new AttemptError("invalid_state", "The attempt has closed");
    if (this.#o.now() > state.expiresAt) throw new AttemptError("expired", "The attempt is past its window");
    const exam = state.exam.proctoring === null ? null : await this.#exam(access.orgId, state.exam.id);
    const contest = exam?.policy.mode === "contest";
    if (contest && state.exam.questions.length === 0) throw new ContestError(403, "contest_not_started", "The contest has not started");
    const question = state.exam.questions.find((q) => q.id === questionId);
    if (question === undefined || question.kind !== "code") throw new AttemptError("not_code", `Question ${questionId} is not a code question on this paper`);
    const scope = candidateScope(access.orgId, access.attemptId);
    const batch = JSON.stringify(ops);
    if ((await this.#o.proctor.timelineBytes(scope, access.attemptId)) + Buffer.byteLength(batch, "utf8") > MAX_TIMELINE_BYTES) {
      throw new AttemptError("too_many_runs", "This attempt has sent as much of its typing as is kept");
    }
    try {
      await this.#o.proctor.addTimeline(scope, access.attemptId, questionId, batch, new Date(this.#o.now()));
    } catch (error) {
      if (error instanceof NoDataKey) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
    if (!contest && !watchedAsContest(state.exam.level)) return;
    const burst = typingBurst(ops);
    if (burst !== null) await this.serverEvent(access.orgId, access.attemptId, "typing_burst", { chars: burst.chars, ms: burst.ms, questionId: questionId.slice(0, 80) });
  }

  // --- the invigilator's side -------------------------------------------------

  /**
   * A proctored contest's attempt is read only as every contest route reads it (contest-access.ts contestStaff, §5.1):
   * by a person, never an API key, who sees contests (contest:read). Its photos, events and typing leave no other way,
   * one attempt at a time included. Any other exam's attempt is attempt:read's, as before.
   */
  /** Whether an attempt sits a proctored contest's exam (cached: an attempt sits one exam for good). */
  async #isContest(actor: Actor, attemptId: AttemptId): Promise<boolean> {
    const key = `${actor.orgId}/${attemptId}`;
    let examId: string | null = this.#examOf.get(key) ?? null;
    if (examId === null) {
      examId = await this.#o.proctor.examOf(staffScope(actor.orgId), attemptId);
      if (examId === null) return false;
      if (this.#examOf.size > 50_000) this.#examOf.clear();
      this.#examOf.set(key, examId);
    }
    return (await this.#exam(actor.orgId, examId))?.policy.mode === "contest";
  }

  async #contestRule(actor: Actor, attemptId: AttemptId): Promise<void> {
    const key = `${actor.orgId}/${attemptId}`;
    let examId: string | null = this.#examOf.get(key) ?? null;
    if (examId === null) {
      examId = await this.#o.proctor.examOf(staffScope(actor.orgId), attemptId);
      if (examId === null) return;
      // An attempt sits one exam for good: the wall's photos (24 a page, every few seconds) do not each look it up.
      if (this.#examOf.size > 50_000) this.#examOf.clear();
      this.#examOf.set(key, examId);
    }
    contestReadRule(actor, await this.#exam(actor.orgId, examId));
  }

  async view(actor: Actor, attemptId: AttemptId): Promise<ProctoringView> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    await this.#contestRule(actor, attemptId);
    return this.viewFor(actor.orgId, attemptId);
  }

  /** The same, for a page that has settled who may see this attempt itself: a job's applicant's. */
  async viewFor(orgId: OrgId, attemptId: AttemptId): Promise<ProctoringView> {
    const scope = staffScope(orgId);
    const { opened } = await this.#o.store.loadBoth(scope, attemptId);
    const first = opened[0]?.event;
    if (first === undefined || first.type !== "attempt_started") throw new AttemptError("not_found", "No such attempt");
    const exam = await this.#o.store.loadExamFor(scope, first.examId, attemptId);
    const folded = foldAttempt(opened);
    const identity = folded.ok ? folded.projection.identity : null;
    const [selfies, ids, snapshots, events] = await Promise.all([
      this.#o.proctor.media(scope, attemptId, "selfie", 1),
      this.#o.proctor.media(scope, attemptId, "id", 1),
      this.#o.proctor.media(scope, attemptId, "snapshot", 500),
      this.#o.proctor.events(scope, attemptId),
    ]);
    const selfie = selfies[0] ?? null;
    const id = ids[0] ?? null;
    return {
      examId: first.examId,
      policy: exam?.policy.proctoring ?? null,
      identity: {
        selfie,
        id,
        capturedAt: identity?.capturedAt ?? null,
        review:
          identity?.review === null || identity?.review === undefined
            ? null
            : { outcome: identity.review.outcome, reason: identity.review.reason, decidedBy: identity.review.decidedBy.name, at: identity.review.at },
        matchesLedger: identity === null || (selfie?.sha256 === identity.selfieSha256 && id?.sha256 === identity.idSha256),
      },
      snapshots,
      events,
    };
  }

  /** How each code answer of an attempt was written, for playback (G4). */
  async playback(actor: Actor, attemptId: AttemptId): Promise<readonly CodePlayback[]> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    await this.#contestRule(actor, attemptId);
    return this.playbackFor(actor.orgId, attemptId);
  }

  /** The same, for a page that has settled who may see this attempt itself. */
  async playbackFor(orgId: OrgId, attemptId: AttemptId): Promise<readonly CodePlayback[]> {
    let batches;
    try {
      batches = await this.#o.proctor.timeline(staffScope(orgId), attemptId);
    } catch (error) {
      if (error instanceof NoDataKey) throw new AttemptError("not_found", "This attempt's typing has been erased");
      throw error;
    }
    const byQuestion = new Map<string, TimelineOp[]>();
    for (const { questionId, batch } of batches) {
      const ops = byQuestion.get(questionId) ?? [];
      ops.push(...(JSON.parse(batch) as TimelineOp[]));
      byQuestion.set(questionId, ops);
    }
    return [...byQuestion].map(([questionId, ops]) => {
      const pastes = ops.filter((o) => o.paste === true).map((o) => ({ t: o.t, chars: o.ins.length }));
      return { questionId, ops, pastes, largePastes: pastes.filter((p) => p.chars >= LARGE_PASTE).length };
    });
  }

  /** One photo, opened, with its hash checked against what was stored. */
  async photo(actor: Actor, attemptId: AttemptId, mediaId: string): Promise<{ image: Buffer; type: string }> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    await this.#contestRule(actor, attemptId);
    return this.photoFor(actor.orgId, attemptId, mediaId);
  }

  /** The same, for a page that has settled who may see this photo itself: a job's final check. */
  async photoFor(orgId: OrgId, attemptId: AttemptId, mediaId: string): Promise<{ image: Buffer; type: string }> {
    let opened;
    try {
      opened = await this.#o.proctor.open(staffScope(orgId), attemptId, mediaId);
    } catch (error) {
      if (error instanceof NoDataKey) throw new AttemptError("not_found", "This attempt's photos have been erased");
      throw error;
    }
    if (opened === null) throw new AttemptError("not_found", "No such photo");
    if (createHash("sha256").update(opened.image).digest("hex") !== opened.record.sha256) {
      throw new AttemptError("invalid_state", "This photo does not match the hash it was stored with");
    }
    const png = opened.image[0] === 0x89;
    return { image: opened.image, type: png ? "image/png" : "image/jpeg" };
  }

  /**
   * A person's decision on the identity photos, with their name and reason in the ledger. On a proctored contest's
   * attempt it is a reviewer's (CONTEST.md §2.3, §2.4): `integrity:decide`, a person signed in in two steps, never an
   * invigilator, whose `attempt:extend` decides it on any other exam.
   */
  async reviewIdentity(actor: Actor, attemptId: AttemptId, outcome: "verified" | "rejected", reason: string): Promise<void> {
    if (await this.#isContest(actor, attemptId)) {
      if (actor.kind !== "user") throw new ContestError(403, PEOPLE_RUN_CONTESTS.error, PEOPLE_RUN_CONTESTS.message);
      const refusal = refusalOf(actor, "integrity:decide");
      if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
    } else if (!can(actor, "attempt:extend")) throw new Forbidden("attempt:extend");
    const trimmed = reason.trim();
    if (trimmed.length < 5) throw new AttemptError("reason_required", "Say what you compared, in a few words");
    const scope = staffScope(actor.orgId);
    try {
      await this.#o.store.append(
        scope,
        attemptId,
        { type: "identity_reviewed", attemptId, outcome, reason: trimmed, decidedBy: { userId: actor.id, name: actor.name } },
        { guard: reviewGuard },
      );
    } catch (error) {
      if (error instanceof AppendRefused) throw new AttemptError("invalid_state", error.message);
      if (error instanceof Error && error.message.startsWith("No such attempt")) throw new AttemptError("not_found", error.message);
      throw error;
    }
    await this.#o.exams.recordAudit(actor, `identity.${outcome}`, attemptId, { reason: trimmed });
  }
}

/** Photos are taken once, while the attempt is open. */
function identityGuard(events: readonly ExamEvent[]): string | null {
  if (events.some((e) => e.type === "identity_captured")) return "The identity photos have already been taken";
  let open = true;
  for (const e of events) {
    if (e.type === "attempt_submitted" || e.type === "attempt_graded" || e.type === "attempt_voided") open = false;
    else if (e.type === "attempt_reopened") open = true;
  }
  return open ? null : "The attempt has closed";
}

/** A review needs photos to review, and comes before grading. */
function reviewGuard(events: readonly ExamEvent[]): string | null {
  if (!events.some((e) => e.type === "identity_captured")) return "No identity photos have been taken";
  if (events.some((e) => e.type === "attempt_graded" || e.type === "attempt_voided" || e.type === "data_erased")) {
    return "The attempt is graded, set aside or erased";
  }
  return null;
}

/** The identity check's state, from a projection's `identity`. */
export function identityState(identity: { readonly review: { readonly outcome: "verified" | "rejected" } | null } | null): LiveProctoring["identity"] {
  if (identity === null) return "not_taken";
  return identity.review === null ? "pending" : identity.review.outcome;
}
