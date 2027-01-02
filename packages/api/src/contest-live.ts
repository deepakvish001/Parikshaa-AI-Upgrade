import { randomUUID } from "node:crypto";
import {
  LOCK_STALE_MS,
  attemptId as toAttemptId,
  examId as toExamId,
  foldAttempt,
  orgId as toOrgId,
  paperOf,
  type AttemptProjection,
  type OrgId,
  type ProctoringPolicy,
} from "@parikshaa/core";
import {
  AlreadyPaused,
  staffScope,
  candidateScope,
  type ClarificationRecord,
  type ContestLiveStore,
  type InvitationStore,
  type LedgerStore,
  type LiveContest,
  type ProctorStore,
  type WallFilter,
  type WallSort,
} from "@parikshaa/store";
import type { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import { BoardCache } from "./contest-board.js";
import { ContestError } from "./contest-errors.js";
import { deviceHash, type SessionLock } from "./contest-lock.js";
import type * as C from "./contest-schemas.js";
import { MAX_EVENT_ROWS, type ProctorService } from "./proctoring.js";
import { AttemptError, MAX_EXTENSION_MINUTES, MIN_VOID_REASON, deadlineOf, type CandidateAccess, type ExamService } from "./service.js";
import { can, refusalOf, type Actor } from "./staff-auth.js";

/**
 * A proctored contest while it runs (docs/learn/CONTEST.md §5.2 #15, #20-#27, #39, #68, #73, #74, #81-#85, §5.4, §5.6;
 * lane C1b): the page's beat, the invigilators' wall, their warnings and announcements, pauses, extensions, reopening,
 * ending and voiding, one candidate's whole record, and clarifications.
 *
 * Nothing here decides about a person by itself. The wall orders tiles by what needs a look; a warning, a pause, an
 * extension, a void are a person's acts, each with a reason, in the attempt's ledger or the audit log. A candidate's
 * new deadline past the contest's end is an owner's (content:publish, two-step sign-in): by then others may be sharing
 * code (§5.6).
 */

export type ContestView = z.infer<typeof C.contestResponse>;
/** The contest as staff see it (C1a's ContestService): what pausing, resuming, extending and ending answer with. */
export type ContestViewer = (actor: Actor, contestId: string) => Promise<ContestView>;

/**
 * What the live side asks of the exam service for a contest's attempt. These are the exam's own acts (a person's, with
 * a reason, in the ledger); a contest's routes reach them with their own permission checked first, so they go past the
 * exam side's refusal of a contest's exam (C1a's `viaContest`, §5.4).
 */
export interface ExamControls {
  heartbeat(access: CandidateAccess): Promise<{ readonly state: AttemptProjection["attempt"]["state"]; readonly expiresAt: number }>;
  extendTime(actor: Actor, attemptId: string, minutes: number, reason: string): Promise<number>;
  reopen(actor: Actor, attemptId: string, minutes: number, reason: string): Promise<number>;
  voidAttempt(actor: Actor, attemptId: string, reason: string): Promise<void>;
  submitAttempt(access: CandidateAccess): Promise<void>;
  closeIfExpired(orgId: OrgId, attemptId: string): Promise<boolean>;
  recordAudit(actor: Actor, action: string, target: string, detail?: Record<string, unknown>): Promise<void>;
}

/** The exam service's acts with a contest's pass (C1a adds `{ viaContest: true }` as their last argument; until then it is ignored). */
export function examControls(exams: ExamService): ExamControls {
  const via = { viaContest: true } as const;
  const withPass = <A extends unknown[], R>(fn: (...args: A) => R) => (...args: A): R => (fn as unknown as (...a: unknown[]) => R).call(exams, ...args, via);
  return {
    heartbeat: (access) => exams.heartbeat(access),
    extendTime: (actor, id, minutes, reason) => withPass(exams.extendTime)(actor, toAttemptId(id), minutes, reason),
    reopen: (actor, id, minutes, reason) => withPass(exams.reopen)(actor, toAttemptId(id), minutes, reason),
    voidAttempt: (actor, id, reason) => withPass(exams.voidAttempt)(actor, toAttemptId(id), reason),
    submitAttempt: (access) => exams.submitAttempt(access),
    closeIfExpired: (orgId, id) => exams.closeIfExpired(orgId, toAttemptId(id)),
    recordAudit: (actor, action, target, detail) => exams.recordAudit(actor, action, target, detail),
  };
}

export interface ContestLiveOptions {
  readonly live: ContestLiveStore;
  readonly ledger: LedgerStore;
  readonly proctor: ProctorStore;
  readonly proctoring: ProctorService;
  readonly invitations: InvitationStore;
  readonly exams: ExamControls;
  readonly lock: SessionLock;
  /**
   * The contest's staff view (C1a's), found when asked: the routes that answer with it (pause, resume, extend, end)
   * answer 501 not_built while it gives null, before they act.
   */
  readonly views?: () => ContestViewer | null;
  /**
   * The contest's clock changed here (a pause, a resume, more time, the end): whoever keeps it for a few seconds
   * (C1a's contestClock, which hides the problems while paused) forgets it at once (§4.2).
   */
  readonly forgetClock?: (orgId: OrgId, examId: string) => void;
  readonly now?: () => number;
  readonly newId?: () => string;
}

/** A page of the wall: 24 tiles (§3.3 A5). */
export const WALL_PAGE = 24;
/** At most so many questions an attempt asks (§5.2 #84). */
export const MAX_QUESTIONS = 30;
/** An announcement's length (announcements, 0008). */
const MAX_ANNOUNCEMENT = 500;
/** How long a process keeps a contest's clock and totals for the beat (§5.4): every beat of 2,000 does not read them. */
const CONTEST_KEEP_MS = 5_000;
/** Every so many beats the attempt is read whole again, though its ledger has not moved (§5.4). */
const FULL_EVERY_BEATS = 8;
/** What makes a tile "flagged" (§3.3 A5): the signals a reviewer would want to see. */
const FLAG_SIGNALS = [
  "many_faces",
  "devtools",
  "virtual_camera",
  "frozen_camera",
  "second_screen",
  "device_cloned",
  "session_takeover",
  "paste_blocked",
  "large_paste",
  "typing_burst",
  "fullscreen_exit.counted",
  "screen_missing",
  "auto_submit",
  "auto_submit.server",
  "judge_budget_spent",
];

const MINUTE = 60_000;
/**
 * Events one candidate's drawer reads (§5.2 #39): every row kept. The page's and the phone's are each held to
 * {@link MAX_EVENT_ROWS}; the server's own by their kinds' caps, a few hundred each.
 */
const DRAWER_EVENTS = 3 * MAX_EVENT_ROWS;

type Status = z.infer<typeof C.beatBody>;

/** The attempt as the beat keeps it: read whole when its ledger moves, or every eighth beat. */
interface KeptAttempt {
  readonly seq: number;
  readonly state: AttemptProjection["attempt"]["state"];
  readonly expiresAt: number;
  readonly beats: number;
}

export class ContestLiveService {
  readonly #o: Required<ContestLiveOptions>;
  /** Each contest's clock and totals, read once however many beats ask (single flight), kept {@link CONTEST_KEEP_MS}. */
  readonly #contests: BoardCache<{ readonly contest: LiveContest; readonly totals: Awaited<ReturnType<ContestLiveStore["totals"]>>; readonly at: number }>;
  readonly #attempts = new Map<string, KeptAttempt>();

  constructor(options: ContestLiveOptions) {
    this.#o = { now: () => Date.now(), newId: () => randomUUID(), views: () => null, forgetClock: () => undefined, ...options };
    this.#contests = new BoardCache({ keepMs: CONTEST_KEEP_MS, maxEntries: 1_000, now: () => this.#o.now() });
  }

  /** Whether pausing, resuming, extending and ending can answer with the contest's view. */
  get viewable(): boolean {
    return this.#o.views() !== null;
  }

  // --- reads -----------------------------------------------------------------------------------------------------------------

  async #contest(orgId: OrgId, contestId: string): Promise<LiveContest> {
    const contest = await this.#o.live.contest(staffScope(orgId), contestId);
    if (contest === null) throw new ContestError(404, "not_found", "No such contest");
    return contest;
  }

  /**
   * The contest's clock and totals, kept a few seconds per process (§5.4); a pause, a resume or an extension here drops
   * it. Read once for every beat that asks while it is read (2,000 beats every few seconds).
   */
  #kept(orgId: OrgId, contestId: string) {
    return this.#contests.get(`${orgId}/${contestId}/`, async () => {
      const at = this.#o.now();
      const contest = await this.#contest(orgId, contestId);
      const totals = await this.#o.live.totals(staffScope(orgId), contestId, contest.examId);
      return { contest, totals, at };
    });
  }

  /** Drop what this process keeps of a contest and its attempts: they changed here. */
  #changed(orgId: OrgId, contestId: string, attemptId?: string): void {
    this.#contests.forget(`${orgId}/${contestId}/`);
    if (attemptId !== undefined) {
      this.#attempts.delete(attemptId);
      this.#o.proctoring.forget(attemptId);
    }
  }

  /** The contest a candidate's attempt is in, or 404. */
  async #contestOfAttempt(claims: AttemptClaims): Promise<LiveContest> {
    const contest = await this.#o.lock.contestOf(claims.orgId, claims.examId);
    if (contest === null) throw new ContestError(404, "not_a_contest", "This attempt is not a contest's");
    return contest;
  }

  /** The attempt is this contest's, or 404. */
  async #entrant(orgId: OrgId, contestId: string, attemptId: string) {
    const entrant = await this.#o.live.entrantOfAttempt(staffScope(orgId), attemptId);
    if (entrant === null || entrant.contestId !== contestId) throw new ContestError(404, "not_found", "No such attempt in this contest");
    return entrant;
  }

  /** An attempt's ledger, folded: where it stands and its deadline, as the exam service would say. */
  async #attempt(orgId: OrgId, attemptId: string) {
    const scope = staffScope(orgId);
    const { record, opened } = await this.#o.ledger.loadBoth(scope, toAttemptId(attemptId));
    const first = opened[0]?.event;
    if (first === undefined || first.type !== "attempt_started") throw new ContestError(404, "not_found", "No such attempt");
    const exam = await this.#o.ledger.loadExam(scope, first.examId);
    if (exam === null) throw new ContestError(404, "not_found", "No such exam");
    const folded = foldAttempt(opened, { exam: paperOf(exam, first.questionIds) });
    if (!folded.ok) throw new Error(`Attempt ${attemptId} does not fold at ${folded.seq}: ${folded.reason}`);
    const submitted = record.filter((e) => e.event.type === "attempt_submitted").at(-1)?.timestamp ?? null;
    return { projection: folded.projection, exam, deadline: deadlineOf(folded.projection, exam), submittedAt: submitted };
  }

  // --- the page's beat (§5.2 #68, §5.4) ------------------------------------------------------------------------------------------

  /**
   * The page's beat, every 15 seconds: the device's time and what the page sees, for the wall; back, the clock, a pause,
   * warnings not yet read, how many announcements and answers there are, the phone and the board's version. One
   * statement (the store's beat) beside the lock's read; the contest's clock and totals come from a few seconds' copy,
   * and the attempt is read whole only when its ledger moved (an extension, a Submit, a decision) or every eighth beat.
   * The first beat after the server recorded the page offline ends that span (§5.4).
   */
  async beat(claims: AttemptClaims, body: Status, ip: string, userAgent: string | undefined): Promise<z.infer<typeof C.beatResponse>> {
    const contest = await this.#contestOfAttempt(claims);
    const now = this.#o.now();
    const lock = this.#o.lock;
    const status = {
      visible: body.visible,
      focus: body.focus,
      fullscreen: body.fullscreen,
      screenShare: body.screenShare,
      cameraOn: body.cameraOn,
      ...(body.face === null ? {} : { face: body.face }),
      eye: body.eye,
      online: body.online,
      queued: body.queued,
      ...(body.letter === undefined || body.letter === null ? {} : { letter: body.letter }),
    };
    const hash = deviceHash(body.deviceId);
    const place = { ipHmac: lock.ipHmac(ip), uaHash: lock.uaHash(userAgent) };
    const facts = await this.#o.live.beat(staffScope(claims.orgId), {
      attemptId: claims.attemptId,
      contestId: contest.id,
      deviceHash: hash,
      status,
      ...place,
      at: new Date(now),
    });
    if (!facts.active) {
      if (await lock.released(claims.orgId, claims.attemptId, hash)) return this.#closedBeat(claims, contest.id, now);
      throw new ContestError(409, "session_superseded", "This contest is open on another device");
    }
    if (facts.registration === "disqualified") throw new ContestError(403, "disqualified", "This registration was disqualified: the contest is closed to it");
    lock.prime(claims.attemptId, facts.registration, hash, place);
    if (facts.origin !== null && facts.origin.switched) await lock.recordOrigin(claims.orgId, claims.attemptId, hash, facts.origin, ip, userAgent);
    if (facts.offlineSince !== null) {
      await this.#o.proctoring.serverEvent(claims.orgId, claims.attemptId, "online", { gapMs: Math.max(0, now - Date.parse(facts.offlineSince)) }, { when: { key: "offline.server", open: true } });
    }
    const attempt = await this.#attemptForBeat(claims, facts.ledgerSeq);
    const { contest: clock, totals } = await this.#kept(claims.orgId, contest.id);
    return {
      state: attempt.state,
      now: new Date(now).toISOString(),
      endsAt: new Date(attempt.expiresAt).toISOString(),
      revealAt: clock.startsAt,
      paused: facts.paused,
      warnings: facts.warnings.map((w) => ({ id: w.id, message: w.message, sentAt: w.sentAt, ackedAt: w.ackedAt })),
      announcements: totals.announcements,
      clarifications: facts.answered + totals.answeredToAll,
      eye: facts.eye === null ? null : { state: facts.eye.state as "waiting", phoneLabel: facts.eye.phoneLabel, lastPhotoAt: facts.eye.lastPhotoAt },
      boardVersion: totals.boardVersion,
    };
  }

  /** The beat of a device the attempt let go when it closed for good (a void): where it stands, and nothing more. */
  async #closedBeat(claims: AttemptClaims, contestId: string, now: number): Promise<z.infer<typeof C.beatResponse>> {
    const read = await this.#o.exams.heartbeat(claims);
    const { contest: clock, totals } = await this.#kept(claims.orgId, contestId);
    return {
      state: read.state,
      now: new Date(now).toISOString(),
      endsAt: new Date(read.expiresAt).toISOString(),
      revealAt: clock.startsAt,
      paused: false,
      warnings: [],
      announcements: totals.announcements,
      clarifications: 0,
      eye: null,
      boardVersion: totals.boardVersion,
    };
  }

  async #attemptForBeat(claims: AttemptClaims, seq: number): Promise<KeptAttempt> {
    const kept = this.#attempts.get(claims.attemptId);
    if (kept !== undefined && kept.seq === seq && kept.beats + 1 < FULL_EVERY_BEATS) {
      const next = { ...kept, beats: kept.beats + 1 };
      this.#attempts.set(claims.attemptId, next);
      return next;
    }
    const read = await this.#o.exams.heartbeat(claims);
    const fresh = { seq, state: read.state, expiresAt: read.expiresAt, beats: 0 };
    if (this.#attempts.size > 50_000) this.#attempts.clear();
    this.#attempts.set(claims.attemptId, fresh);
    return fresh;
  }

  // --- the candidate's other requests ------------------------------------------------------------------------------------------

  /** The candidate read an invigilator's warning (§5.2 #73): recorded, and an event (warning_ack). */
  async ackWarning(claims: AttemptClaims, warningId: string): Promise<void> {
    const at = this.#o.now();
    if (!(await this.#o.live.ackWarning(candidateScope(claims.orgId, claims.attemptId), claims.attemptId, warningId, new Date(at)))) {
      throw new ContestError(404, "not_found", "No such warning, or it was read already");
    }
    await this.#o.proctor.addEvent(staffScope(claims.orgId), claims.attemptId, "warning_ack", new Date(at), { detail: { warningId: warningId.slice(0, 80) } });
  }

  /** A picture of the shared screen (§5.2 #74, §6.5). */
  async screenSnapshot(claims: AttemptClaims, image: string, trigger: string, eventId?: string): Promise<void> {
    await this.#contestOfAttempt(claims);
    await this.#o.proctoring.screenSnapshot(claims, image, trigger, eventId);
  }

  /** A question for staff (§5.2 #84), at most {@link MAX_QUESTIONS} an attempt, while the attempt is open. */
  async ask(claims: AttemptClaims, letter: string | null, question: string): Promise<z.infer<typeof C.attemptClarificationResponse>> {
    const { contest } = await this.#kept(claims.orgId, (await this.#contestOfAttempt(claims)).id);
    if (contest.state !== "scheduled" && contest.state !== "live") throw new ContestError(409, "contest_over", "Questions are for while the contest runs");
    const scope = candidateScope(claims.orgId, claims.attemptId);
    if ((await this.#o.live.asked(scope, claims.attemptId)) >= MAX_QUESTIONS) {
      throw new ContestError(429, "too_many_questions", `At most ${MAX_QUESTIONS} questions an attempt`);
    }
    const asked = await this.#o.live.ask(scope, { id: this.#o.newId(), contestId: contest.id, attemptId: claims.attemptId, letter, question: question.trim(), at: new Date(this.#o.now()) });
    return mine(asked, claims.attemptId);
  }

  /** The candidate's own questions, and every answer given to everyone (§5.2 #85): another's question is not shown, only its answer. */
  async ownClarifications(claims: AttemptClaims): Promise<z.infer<typeof C.attemptClarificationsResponse>> {
    const contest = await this.#contestOfAttempt(claims);
    const own = await this.#o.live.clarifications(candidateScope(claims.orgId, claims.attemptId), { attemptId: claims.attemptId });
    const toAll = (await this.#o.live.answeredToAll(staffScope(claims.orgId), contest.id)).filter((c) => c.attemptId !== claims.attemptId);
    const all = [...own.map((c) => mine(c, claims.attemptId)), ...toAll.map((c) => mine(c, claims.attemptId))];
    return { clarifications: all.sort((a, b) => (a.answeredAt ?? a.askedAt ?? "").localeCompare(b.answeredAt ?? b.askedAt ?? "")) };
  }

  /** Whether an attempt may Run and Submit now (C1a's judge asks, §5.6): neither the contest nor the attempt paused. */
  async pausedFor(orgId: OrgId, contestId: string, attemptId: string): Promise<boolean> {
    const pauses = await this.#o.live.pauses(staffScope(orgId), contestId);
    return pauses.some((p) => p.endedAt === null && (p.attemptId === null || p.attemptId === attemptId));
  }

  // --- the wall (§5.2 #15, §3.3 A5) --------------------------------------------------------------------------------------------

  async wall(actor: Actor, contestId: string, query: { readonly page?: number; readonly filter?: WallFilter; readonly sort?: WallSort }): Promise<z.infer<typeof C.contestLiveResponse>> {
    const scope = staffScope(actor.orgId);
    const contest = await this.#contest(actor.orgId, contestId);
    const policy = await this.#policy(actor.orgId, contest.examId);
    const now = new Date(this.#o.now());
    const page = query.page ?? 1;
    const [wall, stats] = await Promise.all([
      this.#o.live.wall(scope, contestId, {
        page,
        size: WALL_PAGE,
        filter: query.filter ?? "all",
        sort: query.sort ?? "attention",
        camera: policy !== null && policy.snapshotEverySeconds !== null,
        screen: policy?.screenShare === true,
        signals: FLAG_SIGNALS,
        staleMs: LOCK_STALE_MS,
        now,
      }),
      this.#o.live.stats(scope, contestId, now, LOCK_STALE_MS),
    ]);
    return {
      now: now.toISOString(),
      state: contest.state,
      pausedAt: contest.pausedAt,
      endsAt: contest.endsAt,
      stats: {
        live: stats.live,
        submissionsPerSecond: Math.round((stats.submissionsLastMinute / 60) * 100) / 100,
        judgeQueue: stats.judgeQueue,
        judgeP95Ms: stats.judgeP95Ms,
        errors: stats.errors,
        openFlags: stats.openFlags,
      },
      tiles: wall.rows.map((r) => ({
        attemptId: r.attemptId,
        registrationId: r.registrationId,
        displayName: r.displayName,
        learnerName: r.learnerName,
        status: r.status,
        lastSeenAt: r.lastSeenAt,
        device: r.device?.status ?? null,
        latest: r.latest,
        counts: r.counts,
        letter: r.letter,
        solved: r.solved,
        score: r.score,
        unackedWarnings: r.unackedWarnings,
        paused: r.paused,
        openCases: r.openCases,
        attention: r.attention,
      })),
      total: wall.total,
      page,
    };
  }

  async #policy(orgId: OrgId, examId: string): Promise<ProctoringPolicy | null> {
    const exam = await this.#o.ledger.loadExam(staffScope(orgId), toExamId(examId));
    return exam?.policy.proctoring ?? null;
  }

  // --- what invigilators send ------------------------------------------------------------------------------------------------

  /** Tell everyone in the contest something (§5.2 #20): at most 500 characters. Audited as contest.announced. */
  async announce(actor: Actor, contestId: string, message: string): Promise<z.infer<typeof C.announcementResponse>> {
    const contest = await this.#contest(actor.orgId, contestId);
    const text = message.trim();
    if (text.length === 0 || text.length > MAX_ANNOUNCEMENT) throw new ContestError(422, "too_long", `An announcement is 1 to ${MAX_ANNOUNCEMENT} characters`);
    const id = this.#o.newId();
    const at = new Date(this.#o.now());
    await this.#o.live.announce(staffScope(actor.orgId), { id, examId: contest.examId, message: text, authorName: actor.name, at });
    await this.#o.exams.recordAudit(actor, "contest.announced", contestId, { announcementId: id });
    this.#changed(actor.orgId, contestId);
    return { id, message: text, authorName: actor.name, at: at.toISOString() };
  }

  /** Warn one candidate (§5.2 #21): a ready message or the invigilator's own words. Audited as contest.warning_sent. */
  async warn(actor: Actor, contestId: string, attemptId: string, preset: string | null, message: string): Promise<z.infer<typeof C.warningResponse>> {
    await this.#entrant(actor.orgId, contestId, attemptId);
    const warning = await this.#o.live.addWarning(staffScope(actor.orgId), {
      id: this.#o.newId(),
      contestId,
      attemptId,
      preset,
      message: message.trim(),
      sentBy: actor.name,
      at: new Date(this.#o.now()),
    });
    await this.#o.exams.recordAudit(actor, "contest.warning_sent", attemptId, { contestId, warningId: warning.id, preset });
    return { id: warning.id, attemptId, preset: warning.preset, message: warning.message, sentBy: warning.sentBy, sentAt: warning.sentAt, ackedAt: warning.ackedAt };
  }

  // --- pauses, extensions, the end (§5.6) ------------------------------------------------------------------------------------------

  /**
   * Pause the whole contest (§5.2 #22): Run and Submit wait (C1a's judge asks), the clock stops, and before the start
   * the problems stay hidden. Audited as contest.paused.
   */
  async pause(actor: Actor, contestId: string, reason: string): Promise<void> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "paused");
    await this.#startPause(actor, contestId, null, reason);
    this.#o.forgetClock(actor.orgId, contest.examId);
    await this.#o.exams.recordAudit(actor, "contest.paused", contestId, { reason });
    this.#changed(actor.orgId, contestId);
  }

  /**
   * Resume the whole contest (§5.2 #22, §5.6): the minutes it was paused after the start are given back, rounded up to
   * whole minutes: the contest's end, its window's close and every open attempt's deadline move by them (each in its
   * ledger as time_extended). Only while the contest is still to run or running: the sweep does not end a paused
   * contest, nor close its attempts (§5.6), and ending it by hand ends its pauses. Audited as contest.resumed.
   */
  async resume(actor: Actor, contestId: string, reason: string): Promise<{ readonly minutes: number; readonly failed: readonly string[] }> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "resumed");
    extensionReason(`Paused: ${reason}`);
    const ended = await this.#o.live.endPause(staffScope(actor.orgId), contestId, null, actor.name, new Date(this.#o.now()));
    if (ended === null) throw new ContestError(409, "not_paused", "The contest is not paused");
    this.#o.forgetClock(actor.orgId, contest.examId);
    const lost = Math.max(0, Date.parse(ended.endedAt!) - Math.max(Date.parse(ended.startedAt), Date.parse(contest.startsAt)));
    const minutes = Math.ceil(lost / MINUTE);
    const failed = minutes > 0 ? await this.#extendAll(actor, contest, minutes, `Paused: ${reason}`) : [];
    await this.#o.exams.recordAudit(actor, "contest.resumed", contestId, { reason, minutes, failed });
    this.#changed(actor.orgId, contestId);
    return { minutes, failed };
  }

  /** Give the whole contest more time (§5.2 #24): its end, its window and every open attempt. Audited as contest.extended. */
  async extend(actor: Actor, contestId: string, minutes: number, reason: string): Promise<{ readonly failed: readonly string[] }> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "given more time");
    // As each attempt's ledger takes it (ExamService.extendTime), before the contest's end or window moves: a refusal
    // changes nothing, and a second try does not move the end twice.
    extensionReason(reason);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > MAX_EXTENSION_MINUTES) throw new AttemptError("invalid_extension", `Extend by 1 to ${MAX_EXTENSION_MINUTES} whole minutes`);
    const failed = await this.#extendAll(actor, contest, minutes, reason);
    await this.#o.exams.recordAudit(actor, "contest.extended", contestId, { minutes, reason, failed });
    this.#changed(actor.orgId, contestId);
    return { failed };
  }

  /**
   * The contest's end and window, then each open attempt: one that closed meanwhile is named, never stopping the rest.
   * The reason is checked by the caller, before this moves anything.
   */
  async #extendAll(actor: Actor, contest: LiveContest, minutes: number, reason: string): Promise<readonly string[]> {
    const scope = staffScope(actor.orgId);
    const at = new Date(this.#o.now());
    await this.#o.live.extendEnd(scope, contest.id, minutes * MINUTE, at);
    this.#o.forgetClock(actor.orgId, contest.examId);
    await this.#moveWindow(actor.orgId, contest.examId, minutes * MINUTE);
    const failed: string[] = [];
    for (const attemptId of await this.#o.live.openAttempts(scope, contest.id)) {
      try {
        await this.#giveTime(actor, attemptId, minutes, reason);
        this.#changed(actor.orgId, contest.id, attemptId);
      } catch {
        failed.push(attemptId);
      }
    }
    return failed;
  }

  /**
   * Minutes owed to one attempt, in its ledger (time_extended): a pause longer than one extension may give
   * ({@link MAX_EXTENSION_MINUTES}) is given back in as many as it takes, each with the same reason.
   */
  async #giveTime(actor: Actor, attemptId: string, minutes: number, reason: string): Promise<number> {
    let expiresAt = 0;
    for (let left = minutes; left > 0; left -= MAX_EXTENSION_MINUTES) {
      expiresAt = await this.#o.exams.extendTime(actor, attemptId, Math.min(left, MAX_EXTENSION_MINUTES), reason);
    }
    return expiresAt;
  }

  /** The exam's window closes `ms` later, and every invitation not yet used with it (no message: contest invitations have no channel). */
  async #moveWindow(orgId: OrgId, examId: string, ms: number): Promise<void> {
    const scope = staffScope(orgId);
    const from = await this.#o.invitations.getWindow(scope, examId);
    if (from === null) return;
    const to = { ...from, closesAt: new Date(Date.parse(from.closesAt) + ms).toISOString() };
    await this.#o.invitations.moveWindow(scope, examId, from, to, { retime: false, messages: () => [] });
  }

  async #startPause(actor: Actor, contestId: string, attemptId: string | null, reason: string): Promise<void> {
    try {
      await this.#o.live.startPause(staffScope(actor.orgId), { id: this.#o.newId(), contestId, attemptId, reason, by: actor.name, at: new Date(this.#o.now()) });
    } catch (error) {
      if (error instanceof AlreadyPaused) throw new ContestError(409, "already_paused", attemptId === null ? "The contest is paused already" : "This candidate is paused already");
      throw error;
    }
  }

  /** Pause one candidate (§5.2 #23): their Run and Submit wait, their clock stops. Audited as contest.paused. */
  async pauseAttempt(actor: Actor, contestId: string, attemptId: string, reason: string): Promise<void> {
    running(await this.#contest(actor.orgId, contestId), "paused");
    await this.#entrant(actor.orgId, contestId, attemptId);
    const { projection } = await this.#attempt(actor.orgId, attemptId);
    if (projection.attempt.state !== "in_progress") throw new ContestError(409, "not_open", "Only an open attempt can be paused");
    await this.#startPause(actor, contestId, attemptId, reason);
    await this.#o.exams.recordAudit(actor, "contest.paused", attemptId, { contestId, reason });
  }

  /**
   * Resume one candidate (§5.2 #23, §5.6): their paused minutes come back to their own deadline (their ICPC minutes do
   * not change). Past the contest's end only with content:publish (§5.6 rule 1): anyone else's resume gives the minutes
   * up to the end, and the audit line says how many are still owed, for an owner to give (#25). The pause ends either
   * way, so no candidate waits on an owner to be let go on. While the contest runs: the sweep closes no paused attempt
   * (§5.6). Audited as contest.resumed.
   */
  async resumeAttempt(actor: Actor, contestId: string, attemptId: string, reason: string): Promise<void> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "resumed");
    extensionReason(`Paused: ${reason}`);
    await this.#entrant(actor.orgId, contestId, attemptId);
    const open = (await this.#o.live.pauses(staffScope(actor.orgId), contestId)).find((p) => p.attemptId === attemptId && p.endedAt === null);
    if (open === undefined) throw new ContestError(409, "not_paused", "This candidate is not paused");
    const now = this.#o.now();
    const due = Math.ceil(Math.max(0, now - Math.max(Date.parse(open.startedAt), Date.parse(contest.startsAt))) / MINUTE);
    const { projection, deadline } = await this.#attempt(actor.orgId, attemptId);
    const owner = refusalOf(actor, "content:publish") === null;
    const room = Math.max(0, Math.floor((Date.parse(contest.endsAt) - deadline) / MINUTE));
    const given = projection.attempt.state !== "in_progress" ? 0 : owner ? due : Math.min(due, room);
    await this.#o.live.endPause(staffScope(actor.orgId), contestId, attemptId, actor.name, new Date(now));
    if (given > 0) await this.#giveTime(actor, attemptId, given, `Paused: ${reason}`);
    await this.#o.exams.recordAudit(actor, "contest.resumed", attemptId, { contestId, reason, minutes: given, owed: projection.attempt.state === "in_progress" ? due - given : 0 });
    this.#changed(actor.orgId, contestId, attemptId);
  }

  /** A candidate's deadline past the contest's end is an owner's to give (§5.6 rule 1): content:publish, two-step sign-in. */
  #pastTheEnd(actor: Actor, contest: LiveContest, deadline: number): void {
    if (deadline <= Date.parse(contest.endsAt)) return;
    const refusal = refusalOf(actor, "content:publish");
    if (refusal !== null) {
      throw new ContestError(403, refusal.error === "forbidden" ? "past_contest_end" : refusal.error, `Time past the contest's end (${contest.endsAt}) is given only with content:publish: ${refusal.message}`);
    }
  }

  /**
   * Give one candidate more time (§5.2 #25): up to the contest's end with attempt:extend, past it with content:publish.
   * While the contest runs: once it has ended, what runs at the end (similarity, the integrity rules) has read its
   * attempts. In the attempt's ledger (time_extended) and audited by the exam service as attempt.extended, who and why.
   */
  async extendAttempt(actor: Actor, contestId: string, attemptId: string, minutes: number, reason: string): Promise<{ readonly expiresAt: string }> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "given more time");
    await this.#entrant(actor.orgId, contestId, attemptId);
    const { deadline } = await this.#attempt(actor.orgId, attemptId);
    this.#pastTheEnd(actor, contest, deadline + minutes * MINUTE);
    const expiresAt = await this.#o.exams.extendTime(actor, attemptId, minutes, reason);
    this.#changed(actor.orgId, contestId, attemptId);
    return { expiresAt: new Date(expiresAt).toISOString() };
  }

  /**
   * Reopen an attempt submitted by itself (five exits from full screen) or by mistake (§5.2 #81), with the minutes it
   * gets from now; past the contest's end only with content:publish. While the contest runs (§5.2 #81: before it is
   * graded): an ended contest's attempts are closed for good. In its ledger; audited as contest.reopened.
   */
  async reopen(actor: Actor, contestId: string, attemptId: string, minutes: number, reason: string): Promise<{ readonly expiresAt: string }> {
    const contest = await this.#contest(actor.orgId, contestId);
    running(contest, "reopened");
    await this.#entrant(actor.orgId, contestId, attemptId);
    this.#pastTheEnd(actor, contest, this.#o.now() + minutes * MINUTE);
    const expiresAt = await this.#o.exams.reopen(actor, attemptId, minutes, reason);
    await this.#o.exams.recordAudit(actor, "contest.reopened", attemptId, { contestId, minutes, reason });
    this.#changed(actor.orgId, contestId, attemptId);
    return { expiresAt: new Date(expiresAt).toISOString() };
  }

  /**
   * End the contest now (§5.2 #26): every open attempt is submitted with what it had, the contest is ended by this
   * person with their reason (its pauses still open end with it), and its window closes. Audited as contest.ended_early.
   */
  async end(actor: Actor, contestId: string, reason: string): Promise<void> {
    const contest = await this.#contest(actor.orgId, contestId);
    if (contest.state !== "live") throw new ContestError(409, "not_live", "Only a live contest can be ended early; one not started yet is cancelled");
    const scope = staffScope(actor.orgId);
    const open = await this.#o.live.openAttempts(scope, contestId);
    for (const attemptId of open) {
      try {
        await this.#o.exams.submitAttempt({ orgId: actor.orgId, attemptId: toAttemptId(attemptId) });
      } catch (error) {
        if (!(error instanceof AttemptError && error.code === "invalid_state")) throw error;
      }
      this.#changed(actor.orgId, contestId, attemptId);
    }
    const window = await this.#o.invitations.getWindow(scope, contest.examId);
    if (window !== null && Date.parse(window.closesAt) > this.#o.now()) {
      await this.#o.invitations.moveWindow(scope, contest.examId, window, { ...window, closesAt: new Date(Math.max(this.#o.now(), Date.parse(window.opensAt) + 1)).toISOString() }, { retime: false, messages: () => [] });
    }
    await this.#o.live.advance(scope, contestId, "live", "ended", new Date(this.#o.now()), { by: actor.name, reason });
    this.#o.forgetClock(actor.orgId, contest.examId);
    await this.#o.exams.recordAudit(actor, "contest.ended_early", contestId, { reason, submitted: open.length });
    this.#changed(actor.orgId, contestId);
  }

  /**
   * Void a candidate's attempt (§5.2 #27): it leaves the board; their device is let go. In its ledger (attempt_voided)
   * and audited by the exam service as attempt.voided, who and why.
   */
  async voidAttempt(actor: Actor, contestId: string, attemptId: string, reason: string): Promise<void> {
    await this.#entrant(actor.orgId, contestId, attemptId);
    await this.#o.exams.voidAttempt(actor, attemptId, reason);
    await this.#o.live.releaseDevices(staffScope(actor.orgId), attemptId, new Date(this.#o.now()));
    this.#o.lock.forget(attemptId);
    this.#changed(actor.orgId, contestId, attemptId);
  }

  /** The contest as staff see it, after one of the acts above. */
  async view(actor: Actor, contestId: string): Promise<ContestView> {
    const view = this.#o.views();
    if (view === null) throw new ContestError(503, "not_joined", "The contest's view is not joined yet");
    return view(actor, contestId);
  }

  // --- one candidate (§5.2 #39, §3.3 A6) ------------------------------------------------------------------------------------------

  /**
   * One candidate's whole record for an invigilator: identity, every photo (by id), every event, counts, verdicts (never
   * the code), devices, the phone, warnings, pauses and clarifications. The addresses and browsers as they were only
   * for attempt:review (they are opened from their seal); for anyone else the first six characters of the address's HMAC.
   */
  async candidate(actor: Actor, contestId: string, attemptId: string): Promise<z.infer<typeof C.contestCandidateResponse>> {
    const scope = staffScope(actor.orgId);
    await this.#contest(actor.orgId, contestId);
    const registration = await this.#o.live.registrationView(scope, attemptId);
    if (registration === null || registration.contestId !== contestId) throw new ContestError(404, "not_found", "No such attempt in this contest");
    const review = can(actor, "attempt:review");
    const [attempt, media, events, counts, verdicts, devices, eye, warnings, pauses, clarifications, origins] = await Promise.all([
      this.#attempt(actor.orgId, attemptId),
      this.#o.proctor.media(scope, attemptId, undefined, 5_000),
      this.#o.proctor.events(scope, attemptId, DRAWER_EVENTS),
      this.#o.proctor.counts(scope, attemptId),
      this.#o.live.verdicts(scope, contestId, attemptId),
      this.#o.live.devices(scope, attemptId),
      this.#o.live.eyeOf(scope, attemptId),
      this.#o.live.warnings(scope, attemptId),
      this.#o.live.pauses(scope, contestId),
      this.#o.live.clarifications(scope, { attemptId }),
      review ? this.#o.lock.places(actor.orgId, attemptId) : Promise.resolve(null),
    ]);
    const { projection, exam, deadline, submittedAt } = attempt;
    const active = devices.find((d) => d.state === "active") ?? devices.at(-1) ?? null;
    const selfie = media.find((m) => m.kind === "selfie") ?? null;
    const idPhoto = media.find((m) => m.kind === "id") ?? null;
    const identityAsked = exam.policy.proctoring?.identity === true;
    const decision = !identityAsked ? null : projection.identity?.review === null || projection.identity?.review === undefined ? "pending" : projection.identity.review.outcome === "verified" ? "accepted" : "rejected";
    const state = projection.attempt.state;
    return {
      attempt: {
        id: attemptId,
        state,
        startedAt: new Date(projection.attempt.startedAt).toISOString(),
        expiresAt: new Date(deadline).toISOString(),
        submittedAt: submittedAt === null ? null : new Date(submittedAt).toISOString(),
      },
      registration: {
        id: registration.id,
        learnerId: registration.learnerId,
        learnerName: registration.learnerName,
        learnerEmail: registration.learnerEmail,
        displayName: registration.displayName,
        state: registration.state,
        adultDeclared: registration.adultDeclared,
        birthYear: registration.birthYear,
        guardian: registration.guardian,
        // Whoever has an attempt had a guardian agree, so no refusal waits.
        guardianAskAgain: false,
        eligibilityBasis: registration.eligibilityBasis,
        registeredAt: registration.registeredAt,
        withdrawnAt: registration.withdrawnAt,
        checkedAt: registration.checkedAt,
        checkResult: registration.checkResult,
        attemptId,
        attemptState: state,
        device: active === null ? null : { state: active.state, lastSeenAt: active.lastSeenAt },
        ip: review ? (origins?.at(-1)?.ip ?? null) : active === null ? null : active.ipHmac.slice(0, 6),
        disqualifiedBy: registration.disqualifiedBy,
        disqualifiedAt: registration.disqualifiedAt,
        disqualifiedReason: registration.disqualifiedReason,
      },
      identity: {
        accountName: registration.learnerName,
        selfie: selfie === null ? null : { id: selfie.id, takenAt: selfie.takenAt },
        id: idPhoto === null ? null : { id: idPhoto.id, takenAt: idPhoto.takenAt },
        decision,
      },
      media: media.map((m) => ({ id: m.id, kind: m.kind, takenAt: m.takenAt, trigger: m.trigger ?? null, bytes: m.bytes ?? null })),
      events: events.map((e) => ({ id: e.id ?? "", kind: e.kind, at: e.at, source: e.source ?? "page", detail: e.detail ?? null })),
      counts: Object.fromEntries(counts.map((c) => [c.kind, c.n])),
      submissions: verdicts.map((v) => ({ ...v, verdict: v.verdict as z.infer<typeof C.contestCandidateResponse>["submissions"][number]["verdict"] })),
      devices: devices.map((d) => ({ state: d.state, firstSeenAt: d.firstSeenAt, lastSeenAt: d.lastSeenAt, ipHmac: d.ipHmac, uaHash: d.uaHash, switches: d.switches, status: d.status })),
      origins,
      eye: eye === null ? null : { state: eye.state, phoneLabel: eye.phoneLabel, claimedAt: eye.claimedAt, confirmedAt: eye.confirmedAt, lastPhotoAt: eye.lastPhotoAt },
      warnings: warnings.map((w) => ({ id: w.id, attemptId: w.attemptId, preset: w.preset, message: w.message, sentBy: w.sentBy, sentAt: w.sentAt, ackedAt: w.ackedAt })),
      pauses: pauses.filter((p) => p.attemptId === null || p.attemptId === attemptId),
      clarifications: clarifications.map((c) => staffClarification(c, registration.displayName)),
    };
  }

  // --- clarifications, for staff (§5.2 #82, #83) --------------------------------------------------------------------------------

  async clarifications(actor: Actor, contestId: string, open: boolean | undefined): Promise<z.infer<typeof C.clarificationsResponse>> {
    await this.#contest(actor.orgId, contestId);
    const scope = staffScope(actor.orgId);
    const [list, entrants] = await Promise.all([this.#o.live.clarifications(scope, { contestId, ...(open === undefined ? {} : { open }) }), this.#o.live.entrants(scope, contestId)]);
    const names = new Map(entrants.map((e) => [e.attemptId, e.displayName]));
    return { clarifications: list.map((c) => staffClarification(c, names.get(c.attemptId) ?? "")) };
  }

  /**
   * Answer a question (§5.2 #83): to the asker, or to everyone, then as an announcement too (cut to 500 characters, the
   * whole answer in the questions everyone reads). Audited as contest.clarified.
   */
  async answer(actor: Actor, contestId: string, clarificationId: string, answer: string, toAll: boolean): Promise<z.infer<typeof C.clarificationResponse>> {
    const contest = await this.#contest(actor.orgId, contestId);
    const scope = staffScope(actor.orgId);
    const asked = (await this.#o.live.clarifications(scope, { contestId })).find((c) => c.id === clarificationId);
    if (asked === undefined) throw new ContestError(404, "not_found", "No such question in this contest");
    const text = answer.trim();
    const answered = await this.#o.live.answer(scope, clarificationId, text, toAll, actor.name, new Date(this.#o.now()));
    if (answered === null) throw new ContestError(404, "not_found", "No such question in this contest");
    if (toAll) {
      const head = asked.letter === null ? "Clarification: " : `Clarification (${asked.letter}): `;
      const whole = `${head}${text}`;
      const message = whole.length <= MAX_ANNOUNCEMENT ? whole : `${whole.slice(0, MAX_ANNOUNCEMENT - 40).trimEnd()}… (the whole answer is in Questions)`;
      await this.#o.live.announce(scope, { id: this.#o.newId(), examId: contest.examId, message, authorName: actor.name, at: new Date(this.#o.now()) });
    }
    await this.#o.exams.recordAudit(actor, "contest.clarified", contestId, { clarificationId, toAll });
    this.#changed(actor.orgId, contestId);
    const entrant = await this.#o.live.entrantOfAttempt(scope, answered.attemptId);
    return staffClarification(answered, entrant?.displayName ?? "");
  }
}

function staffClarification(c: ClarificationRecord, displayName: string): z.infer<typeof C.clarificationResponse> {
  return {
    id: c.id,
    attemptId: c.attemptId,
    displayName,
    letter: c.letter,
    question: c.question,
    askedAt: c.askedAt,
    answer: c.answer,
    answeredBy: c.answeredBy,
    answeredAt: c.answeredAt,
    toAll: c.toAll,
  };
}

/** A question as a candidate reads it: theirs whole; another's, answered to everyone, by its answer alone. */
function mine(c: ClarificationRecord, attemptId: string): z.infer<typeof C.attemptClarificationResponse> {
  const own = c.attemptId === attemptId;
  return {
    id: c.id,
    letter: c.letter,
    question: own ? c.question : null,
    askedAt: own ? c.askedAt : null,
    answer: c.answer,
    answeredAt: c.answeredAt,
    toAll: c.toAll,
    mine: own,
  };
}

/**
 * Acts on the contest's clock and its candidates' time are for a contest still to run, or running (§5.6): once it has
 * ended its attempts are closed for good, and what runs at the end (similarity, the integrity rules) has read them.
 */
function running(contest: LiveContest, what: string): void {
  if (contest.state !== "scheduled" && contest.state !== "live") {
    throw new ContestError(409, "not_running", `Only a contest still to run, or running, can be ${what}: this one is ${contest.state}`);
  }
}

/** A reason each attempt's ledger takes (ExamService.extendTime): checked before anything moves. */
function extensionReason(reason: string): void {
  if (reason.trim().length < MIN_VOID_REASON) {
    throw new AttemptError("reason_required", `More time needs a reason of at least ${MIN_VOID_REASON} characters; it is recorded in each attempt's ledger`);
  }
}
