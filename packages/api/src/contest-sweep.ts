import { LOCK_STALE_MS, examId as toExamId, type OrgId, type ProctoringPolicy } from "@parikshaa/core";
import { staffScope, type ContestLiveStore, type LedgerStore, type LiveContest, type PauseRecord, type ProctorStore, type SqlExecutor, type SweepDevice } from "@parikshaa/store";
import type { ExamControls } from "./contest-live.js";
import type { ProctorService } from "./proctoring.js";

/**
 * A proctored contest's clock and the server's own observations (docs/learn/CONTEST.md §2.5, §5.4; lane C1b), every
 * 15 seconds.
 *
 * The clock: a scheduled contest goes live at its start; a live one ends only once its last open attempt's deadline
 * has passed, extensions included (each is closed as the next write would close it), since a candidate given extra
 * time may still be writing while the rest share code (§5.6); an ended one goes on to review once what runs at the end
 * (similarity, the integrity rules: other lanes' hooks) has run. A paused clock does not run out (§5.6): while the
 * whole contest is paused nothing is closed and it does not end, and an attempt paused on its own is not closed, so the
 * resume can give the minutes back.
 *
 * The server's observations, which a changed browser cannot quiet (§5.4, §7.1): no beat for 45 s (offline, until the
 * next beat ends it), no webcam photo for three intervals (camera_off, until the next photo), no picture of the shared
 * screen for three intervals (screen_missing, once per gap), and no word of the face for two minutes where the face is
 * checked (face_check_unavailable, once per gap). Each is a signal for a person; none decides anything. A paused
 * contest, or attempt, is not watched for them.
 *
 * One process at a time runs a tick (§5.4) when given {@link advisoryExclusive}: what runs at the end (similarity, the
 * integrity rules) then runs once, not in every API process. Without it (one process, the tests) each step is still
 * safe to run twice at once: a state moves only from where it was read, and each signal is decided under its attempt's
 * lock in the store (`when`), so it is recorded once; only the hooks' work would be repeated.
 */

/** How often the server runs the sweep (main.ts): §5.4 counts the beats and the signals in steps of 15 s. */
export const CONTEST_SWEEP_MS = 15_000;

/** No webcam photo for this many intervals is camera_off; no screen picture for this many, screen_missing (§5.4). */
export const MISSED_INTERVALS = 3;
/** The camera's grace at the start, as the exam's live view gives it. */
const CAMERA_GRACE_MS = 60_000;
/** No word of the face from the page's beats for this long, with the face checked, is face_check_unavailable (§5.4). */
export const FACE_SILENT_MS = 2 * 60_000;

/** Another lane's part of the tick (§5.4): the judge's waiting submissions, the integrity rules, the phone, exports. */
export interface SweepHook {
  readonly name: string;
  /** Every tick. */
  tick?(now: number): Promise<void>;
  /** Once a contest has ended, before it goes to review: it does not go on until every hook has run without throwing. */
  ended?(orgId: OrgId, contest: LiveContest): Promise<void>;
  /** Every tick, for each live contest's open attempts (their ids). */
  live?(orgId: OrgId, contest: LiveContest, attemptIds: readonly string[], now: number): Promise<void>;
}

export interface ContestSweepOptions {
  /** Every organisation, to walk (IdentityStore.organisationIds). */
  readonly organisations: () => Promise<readonly OrgId[]>;
  readonly live: ContestLiveStore;
  readonly ledger: LedgerStore;
  readonly proctor: ProctorStore;
  readonly proctoring: ProctorService;
  readonly exams: ExamControls;
  /** What a step that failed should tell the operator; the tick goes on with the next contest. */
  readonly warn: (line: string) => void;
  readonly now?: () => number;
}

/** What one tick did, for the log and the tests. */
export interface SweepReport {
  readonly moved: readonly { readonly contestId: string; readonly to: string }[];
  readonly signals: number;
  readonly closed: number;
}

/** Runs a tick in one process at a time: `ran: false` when another process is running one. */
export type Exclusive = <T>(run: () => Promise<T>) => Promise<{ readonly ran: true; readonly value: T } | { readonly ran: false }>;

/** The tick's key among Postgres's advisory locks. */
const SWEEP_LOCK = "parikshaa:contest-sweep";

/**
 * One process at a time (§5.4: `pg_try_advisory_lock`), for a pool of connections (store `connect`): a transaction on
 * a connection of its own holds a transaction-level advisory lock while the tick runs on the pool's others, and lets it
 * go when it ends (as a crashed process's connection does), so no lock outlives its holder; a transaction-level lock
 * also holds through a transaction-mode pooler. A process that finds it held skips the tick. Never for PGlite, which
 * has one connection: the tick's own statements would wait on the transaction holding the lock.
 */
export function advisoryExclusive(sql: SqlExecutor): Exclusive {
  return async (run) =>
    sql.transaction(async (tx) => {
      const held = await tx.query<{ got: boolean }>(`SELECT pg_try_advisory_xact_lock(hashtext($1)) AS got`, [SWEEP_LOCK]);
      if (held[0]?.got !== true) return { ran: false as const };
      return { ran: true as const, value: await run() };
    });
}

export class ContestSweep {
  readonly #o: Required<ContestSweepOptions>;
  readonly #hooks: SweepHook[] = [];
  #running = false;

  constructor(options: ContestSweepOptions) {
    this.#o = { now: () => Date.now(), ...options };
  }

  /** Add another lane's part of the tick (contest-wiring.ts, under that lane's line). */
  use(hook: SweepHook): this {
    this.#hooks.push(hook);
    return this;
  }

  /**
   * One tick. A tick still running in this process when the next is due is not overlapped: that one is skipped; with
   * `exclusive` ({@link advisoryExclusive}, main.ts's), so is one another process is running.
   */
  async tick(exclusive?: Exclusive): Promise<SweepReport> {
    const none = { moved: [], signals: 0, closed: 0 };
    if (this.#running) return none;
    this.#running = true;
    try {
      if (exclusive === undefined) return await this.#tick();
      const done = await exclusive(() => this.#tick());
      return done.ran ? done.value : none;
    } finally {
      this.#running = false;
    }
  }

  async #tick(): Promise<SweepReport> {
    const report = { moved: [] as { contestId: string; to: string }[], signals: 0, closed: 0 };
    for (const orgId of await this.#o.organisations()) {
      let contests: readonly LiveContest[];
      try {
        contests = await this.#o.live.running(staffScope(orgId));
      } catch (error) {
        this.#o.warn(`contest sweep: ${orgId}: ${error instanceof Error ? error.message : String(error)}`);
        continue;
      }
      for (const contest of contests) {
        try {
          await this.#contest(orgId, contest, report);
        } catch (error) {
          this.#o.warn(`contest sweep: ${orgId}/${contest.id}: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
    }
    const now = this.#o.now();
    for (const hook of this.#hooks) {
      if (hook.tick === undefined) continue;
      try {
        await hook.tick(now);
      } catch (error) {
        this.#o.warn(`contest sweep: ${hook.name}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    return report;
  }

  async #contest(orgId: OrgId, contest: LiveContest, report: { moved: { contestId: string; to: string }[]; signals: number; closed: number }): Promise<void> {
    const scope = staffScope(orgId);
    const now = this.#o.now();
    let current = contest;
    if (current.state === "scheduled" && now >= Date.parse(current.startsAt)) {
      const moved = await this.#o.live.advance(scope, current.id, "scheduled", "live", new Date(now));
      if (moved === null) return;
      report.moved.push({ contestId: current.id, to: "live" });
      current = moved;
    }
    if (current.state === "live") {
      const [open, pauses] = await Promise.all([this.#o.live.openAttempts(scope, current.id), this.#o.live.pauses(scope, current.id)]);
      const paused = openPauses(pauses);
      if (now < Date.parse(current.endsAt)) {
        report.signals += await this.#signals(orgId, current, open, paused, now);
        for (const hook of this.#hooks) if (hook.live !== undefined) await hook.live(orgId, current, open, now);
        return;
      }
      // While the whole contest is paused its clock does not run out (§5.6): nothing is closed, and it does not end; the
      // resume gives every open attempt its minutes back.
      if (paused.whole) return;
      // The contest's time is up: each open attempt is closed once its own deadline has passed, extensions included;
      // one paused on its own is not, until its resume has given its minutes back.
      let still = 0;
      for (const attemptId of open) {
        if (paused.attempts.has(attemptId)) still += 1;
        else if (await this.#o.exams.closeIfExpired(orgId, attemptId)) report.closed += 1;
        else still += 1;
      }
      if (still > 0) {
        report.signals += await this.#signals(orgId, current, await this.#o.live.openAttempts(scope, current.id), paused, now);
        return;
      }
      // Not while a pause opened since: it is left to its resume.
      const ended = await this.#o.live.advance(scope, current.id, "live", "ended", new Date(now), null, { unlessPaused: true });
      if (ended === null) return;
      report.moved.push({ contestId: current.id, to: "ended" });
      current = ended;
    }
    if (current.state === "ended") {
      for (const hook of this.#hooks) if (hook.ended !== undefined) await hook.ended(orgId, current);
      if ((await this.#o.live.advance(scope, current.id, "ended", "reviewing", new Date(this.#o.now()))) !== null) report.moved.push({ contestId: current.id, to: "reviewing" });
    }
  }

  /** The server's own observations for a live contest's open attempts (§5.4), none while paused. Returns how many it recorded. */
  async #signals(orgId: OrgId, contest: LiveContest, attemptIds: readonly string[], paused: OpenPauses, now: number): Promise<number> {
    if (attemptIds.length === 0 || paused.whole) return 0;
    const scope = staffScope(orgId);
    const watched = attemptIds.filter((a) => !paused.attempts.has(a));
    if (watched.length === 0) return 0;
    const exam = await this.#o.ledger.loadExam(scope, toExamId(contest.examId));
    const policy: ProctoringPolicy | null = exam?.policy.proctoring ?? null;
    return observe(this.#o, orgId, policy, watched, { from: Date.parse(contest.startsAt), now });
  }
}

/**
 * What the server itself sees of open attempts (§5.4): beats, photos, pictures of the screen and word of the face that
 * stopped coming. A contest's, from its start; and, with the same thresholds, a job's stricter test (hire-proctoring.ts),
 * which has no sweep of its own to close it: `still` is asked before anything is written of one, so an attempt whose
 * time is up is not said to have gone quiet. Returns how many were recorded.
 */
export async function observe(
  deps: Pick<ContestSweepOptions, "live" | "proctor" | "proctoring">,
  orgId: OrgId,
  policy: ProctoringPolicy | null,
  watched: readonly string[],
  at: { readonly from: number; readonly now: number; readonly still?: (attemptId: string) => Promise<boolean> },
): Promise<number> {
  const scope = staffScope(orgId);
  const { now } = at;
  const [devices, webcam, screen, counted] = await Promise.all([
    deps.live.sweepDevices(scope, watched),
    policy?.snapshotEverySeconds === null || policy === null ? Promise.resolve(new Map<string, number>()) : deps.proctor.lastTaken(scope, watched, "snapshot"),
    policy?.screenShare === true && (policy.screenSnapshotEverySeconds ?? null) !== null ? deps.proctor.lastTaken(scope, watched, "screen") : Promise.resolve(new Map<string, number>()),
    deps.proctor.lastCounted(scope, watched, ["screen_missing", "face_check_unavailable.server", "offline.server", "camera_off.server"]),
  ]);
  const deviceOf = new Map<string, SweepDevice>(devices.map((d) => [d.attemptId, d]));
  let recorded = 0;
  for (const attemptId of watched) {
    const device = deviceOf.get(attemptId);
    if (device === undefined) continue;
    const since = Math.max(at.from, Date.parse(device.firstSeenAt));
    const keys = counted.get(attemptId);
    const events: { kind: "offline" | "camera_off" | "screen_missing" | "face_check_unavailable"; detail: Record<string, number>; when: { key: string; open?: boolean; lastBefore?: Date } }[] = [];

    const lastSeen = Date.parse(device.lastSeenAt);
    if (now - lastSeen > LOCK_STALE_MS) {
      events.push({ kind: "offline", detail: { gapMs: now - lastSeen }, when: { key: "offline.server", open: false } });
    }
    const every = policy?.snapshotEverySeconds ?? null;
    if (every !== null) {
      const last = Math.max(webcam.get(attemptId) ?? 0, since);
      if (now - last > MISSED_INTERVALS * every * 1000 + CAMERA_GRACE_MS) {
        events.push({ kind: "camera_off", detail: { gapMs: now - last }, when: { key: "camera_off.server", open: false } });
      }
    }
    const screenEvery = policy?.screenShare === true ? (policy.screenSnapshotEverySeconds ?? null) : null;
    if (screenEvery !== null) {
      const last = Math.max(screen.get(attemptId) ?? 0, keys?.get("screen_missing")?.lastAt ?? 0, since);
      if (now - last > MISSED_INTERVALS * screenEvery * 1000) {
        events.push({ kind: "screen_missing", detail: { gapMs: now - last }, when: { key: "screen_missing", lastBefore: new Date(last + 1) } });
      }
    }
    if (policy?.faceCheck === true) {
      const faceAt = typeof device.status?.faceAt === "string" ? Date.parse(device.status.faceAt) : 0;
      const last = Math.max(faceAt, keys?.get("face_check_unavailable.server")?.lastAt ?? 0, since);
      if (now - last > FACE_SILENT_MS) {
        events.push({ kind: "face_check_unavailable", detail: { gapMs: now - last }, when: { key: "face_check_unavailable.server", lastBefore: new Date(last + 1) } });
      }
    }
    if (events.length === 0 || (at.still !== undefined && !(await at.still(attemptId)))) continue;
    const added = await deps.proctoring.serverEvents(orgId, attemptId, events);
    recorded += events.length - added.skipped.length;
  }
  return recorded;
}

/** The pauses open in a contest: the whole contest's, and the attempts paused on their own. */
interface OpenPauses {
  readonly whole: boolean;
  readonly attempts: ReadonlySet<string>;
}

function openPauses(pauses: readonly PauseRecord[]): OpenPauses {
  const open = pauses.filter((p) => p.endedAt === null);
  return { whole: open.some((p) => p.attemptId === null), attempts: new Set(open.flatMap((p) => (p.attemptId === null ? [] : [p.attemptId]))) };
}
