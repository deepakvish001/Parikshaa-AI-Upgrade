import type { ContestScoring, ContestState, ResultsVisibility } from "@parikshaa/core";
import { lifecycleSql, withScope, type Scope } from "./ledger-store.js";
import type { AnyMediaKind } from "./proctor-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A proctored contest while it runs (docs/learn/CONTEST.md §4.3, §5.6, §5.9, §3.3 A5; migrations 0092, 0093): the
 * device an attempt runs on (the session lock), the live wall, an invigilator's warnings, pauses and extensions,
 * and clarifications.
 *
 * Lane C1b. A candidate's requests use their attempt's scope (`candidateScope`), whose row-level security keeps them
 * to their own attempt's rows; the rest is staff's. The few reads of a contest and its registrations the live side
 * needs (its clock, who is in it) are here too, by the columns they need, so the lock and the beat do not wait on the
 * contest's own store.
 */

// --- the session lock (§5.9) ------------------------------------------------------------------------------------------

export type DeviceState = "active" | "superseded" | "released";

/** One request's device, as the lock keeps it: never the device's own id or the address, only their hashes. */
export interface DeviceSeen {
  /** SHA-256 of the tab's device id (the `x-parikshaa-device` header). */
  readonly hash: string;
  /** As ProxyService.recordOrigin keeps them. */
  readonly ipHmac: string;
  readonly uaHash: string;
  readonly at: Date;
  /** The address and browser as they are, sealed under the attempt's data key (§6.1); kept with the device. */
  readonly originSealed?: string;
}

/** The latest beat's report of the page (§5.2 #68), for the wall. */
export interface DeviceStatus {
  readonly visible?: boolean;
  readonly focus?: boolean;
  readonly fullscreen?: boolean;
  readonly screenShare?: boolean;
  readonly cameraOn?: boolean;
  readonly face?: "one" | "none" | "many" | "turned" | "unavailable";
  readonly eye?: "none" | "claimed" | "paired" | "lost";
  readonly online?: boolean;
  /** Events waiting in the page's queue. */
  readonly queued?: number;
}

export interface DeviceRecord {
  readonly attemptId: string;
  readonly hash: string;
  readonly state: DeviceState;
  readonly firstSeenAt: string;
  readonly lastSeenAt: string;
  readonly ipHmac: string;
  readonly uaHash: string;
  readonly status: DeviceStatus | null;
  readonly switches: number;
  readonly supersededAt: string | null;
}

/**
 * What claiming a device found (§5.9 step 2): it is the one in use; another is in use (not silent for `staleMs`), so
 * this one may only take over when asked; this one took over; or the other had gone silent and this one simply took
 * its place.
 */
export type DeviceClaim =
  | { readonly outcome: "ok" | "took_over" | "changed"; readonly device: DeviceRecord }
  | { readonly outcome: "in_use"; readonly other: { readonly since: string; readonly lastSeenAt: string; readonly sameNetwork: boolean } };

/** Where a request came from, against the one before it (§5.9 step 4). */
export interface OriginNote {
  /** The address or browser changed since the last request. */
  readonly switched: boolean;
  /** Of the change: the address, the browser, or both. */
  readonly ipChanged: boolean;
  readonly uaChanged: boolean;
  /** It changed back to the place before (A → B → A), the last change being at `previousSwitchAt`. */
  readonly back: boolean;
  readonly previousSwitchAt: string | null;
  readonly switches: number;
}

// --- the wall (§3.3 A5) ---------------------------------------------------------------------------------------------

export type WallFilter = "all" | "attention" | "offline" | "flagged";
export type WallSort = "attention" | "name" | "solved" | "last_seen";

/** One candidate's tile: no image, only which photo is the latest of each kind, for the console to fetch. */
export interface WallRow {
  readonly attemptId: string;
  readonly registrationId: string;
  readonly displayName: string;
  readonly learnerName: string;
  readonly device: Pick<DeviceRecord, "state" | "lastSeenAt" | "status"> | null;
  readonly latest: Readonly<Partial<Record<AnyMediaKind, { readonly id: string; readonly takenAt: string }>>>;
  /** Events by kind (proctor_event_counts), for the tile's chips. */
  readonly counts: Readonly<Record<string, number>>;
  readonly unackedWarnings: number;
  readonly paused: boolean;
  readonly openCases: number;
}

// --- warnings, pauses, clarifications -------------------------------------------------------------------------------------

export interface WarningDraft {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  /** Which of the console's ready messages; null: the invigilator's own words. */
  readonly preset: string | null;
  readonly message: string;
  readonly sentBy: string;
  readonly at: Date;
}

export interface WarningRecord {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  readonly preset: string | null;
  readonly message: string;
  readonly sentBy: string;
  readonly sentAt: string;
  readonly ackedAt: string | null;
}

export interface PauseDraft {
  readonly id: string;
  readonly contestId: string;
  /** Null: the whole contest. */
  readonly attemptId: string | null;
  readonly reason: string;
  readonly by: string;
  readonly at: Date;
}

export interface PauseRecord {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string | null;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly reason: string;
  readonly startedBy: string;
  readonly endedBy: string | null;
}

/** There is an open pause already of the whole contest, or of this attempt (contest_pauses_open). */
export class AlreadyPaused extends Error {
  constructor() {
    super("It is paused already");
    this.name = "AlreadyPaused";
  }
}

export interface ClarificationDraft {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  /** The problem it is about; null: the contest in general. */
  readonly letter: string | null;
  readonly question: string;
  readonly at: Date;
}

export interface ClarificationRecord {
  readonly id: string;
  readonly contestId: string;
  readonly attemptId: string;
  readonly letter: string | null;
  readonly question: string;
  readonly askedAt: string;
  readonly answer: string | null;
  readonly answeredBy: string | null;
  readonly answeredAt: string | null;
  readonly toAll: boolean;
}

// --- the contest, as the live side reads it --------------------------------------------------------------------------------

/** What the lock, the beat, the wall and the sweep need of a contest: its clock and where it stands. */
export interface LiveContest {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly title: string;
  readonly state: ContestState;
  readonly rated: boolean;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly lobbyMinutes: number;
  readonly lateEntryMinutes: number;
  readonly freezeMinutes: number;
  readonly scoring: ContestScoring;
  readonly results: ResultsVisibility;
  readonly pausedAt: string | null;
  readonly updatedAt: string;
}

/** An attempt of a contest, by its registration: who, under what name, and where the registration stands. */
export interface ContestLiveEntrant {
  readonly registrationId: string;
  readonly contestId: string;
  readonly learnerId: string;
  readonly learnerName: string;
  readonly displayName: string;
  readonly state: "registered" | "withdrawn" | "disqualified";
  readonly attemptId: string | null;
}

/** What the session lock keeps of an attempt for a few seconds (§5.9 step 3): the registration's state and the device in use. */
export interface LockFacts {
  readonly registration: "registered" | "withdrawn" | "disqualified" | null;
  readonly activeHash: string | null;
  /** Devices the attempt ever ran on: none yet, and the first to ask may take it. */
  readonly devices: number;
  /**
   * Devices let go when the attempt closed (a void, a disqualification): their page may still read where the attempt
   * stands (voided, submitted) rather than be told another device has it.
   */
  readonly released: readonly string[];
  /**
   * Where the device in use last asked from, as the database holds it (its address's HMAC and its browser's hash): the
   * lock notes a request's place whenever it differs from this, whichever process saw the one before (§5.9 step 4).
   */
  readonly activePlace: { readonly ipHmac: string; readonly uaHash: string } | null;
}

/** The one statement of a beat (§5.4): the device and the attempt touched, and what the page is told back. */
export interface BeatFacts {
  /** False: this device is not the attempt's (superseded, or never claimed). Nothing was written. */
  readonly active: boolean;
  /** Where the request came from, against the request before it. */
  readonly origin: OriginNote | null;
  readonly warnings: readonly WarningRecord[];
  /** The whole contest, or this attempt, is paused. */
  readonly paused: boolean;
  /** Answers to this attempt's own questions (to everyone's are counted per contest). */
  readonly answered: number;
  /** When the server's own offline span began, while it is open: the next beat ends it (§5.4). */
  readonly offlineSince: string | null;
  /** The attempt's ledger: its last sequence number, which moves with every extension, submission or decision. */
  readonly ledgerSeq: number;
  /** The registration's state: a disqualified one is refused (§5.9). */
  readonly registration: "registered" | "withdrawn" | "disqualified" | null;
  /** The phone's link, if one is live. */
  readonly eye: { readonly state: string; readonly phoneLabel: string | null; readonly lastPhotoAt: string | null } | null;
}

/** What changes slowly for everyone in a contest, read once every few seconds per process. */
export interface ContestTotals {
  readonly announcements: number;
  /** Clarifications answered to everyone. */
  readonly answeredToAll: number;
  /** Moves whenever the board would: a new submission, a verdict, a void. */
  readonly boardVersion: string;
}

/** The figures above the wall (§3.3 A5). */
export interface LiveStats {
  readonly live: number;
  readonly submissionsLastMinute: number;
  readonly judgeQueue: number;
  readonly judgeP95Ms: number | null;
  readonly errors: number;
  readonly openFlags: number;
}

/** A device seen by the sweep: the attempt's active one, when it last beat, and what it said. */
export interface SweepDevice {
  readonly attemptId: string;
  readonly firstSeenAt: string;
  readonly lastSeenAt: string;
  readonly status: (DeviceStatus & { readonly faceAt?: string }) | null;
}

/** The wall's options, as the console asks for them. */
export interface WallQuery {
  readonly page: number;
  readonly size: number;
  readonly filter: WallFilter;
  readonly sort: WallSort;
  /** The contest takes webcam photos: a camera off needs a look. */
  readonly camera: boolean;
  /** The contest shares the screen: sharing stopped needs a look. */
  readonly screen: boolean;
  /** Event keys (proctor_event_counts) that make a tile "flagged". */
  readonly signals: readonly string[];
  /** A device silent this long is offline. */
  readonly staleMs: number;
  readonly now: Date;
}

/** A tile's status (§3.3 A5): its dot on the wall. */
export type TileStatus = "online" | "away" | "offline" | "paused" | "submitted" | "not_started";

export interface WallTileRow extends WallRow {
  readonly status: TileStatus;
  readonly lastSeenAt: string | null;
  readonly letter: string | null;
  readonly solved: number;
  readonly score: number | null;
  readonly attention: boolean;
}

const iso = (value: string | Date) => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null) => (value === null ? null : iso(value));
const num = (value: string | number | null | undefined) => (value === null || value === undefined ? 0 : Number(value));

const CONTEST_COLUMNS = `id, exam_id, slug, title, state, rated, starts_at, ends_at, lobby_minutes, late_entry_minutes, freeze_minutes,
  scoring, results, paused_at, updated_at`;

interface ContestRow {
  id: string;
  exam_id: string;
  slug: string;
  title: string;
  state: ContestState;
  rated: boolean;
  starts_at: string | Date;
  ends_at: string | Date;
  lobby_minutes: number;
  late_entry_minutes: number;
  freeze_minutes: number;
  scoring: ContestScoring;
  results: ResultsVisibility;
  paused_at: string | Date | null;
  updated_at: string | Date;
}

const toContest = (r: ContestRow): LiveContest => ({
  id: r.id,
  examId: r.exam_id,
  slug: r.slug,
  title: r.title,
  state: r.state,
  rated: r.rated,
  startsAt: iso(r.starts_at),
  endsAt: iso(r.ends_at),
  lobbyMinutes: r.lobby_minutes,
  lateEntryMinutes: r.late_entry_minutes,
  freezeMinutes: r.freeze_minutes,
  scoring: r.scoring,
  results: r.results,
  pausedAt: isoOrNull(r.paused_at),
  updatedAt: iso(r.updated_at),
});

interface DeviceRow {
  attempt_id: string;
  device_hash: string;
  state: DeviceState;
  first_seen_at: string | Date;
  last_seen_at: string | Date;
  ip_hmac: string;
  ua_hash: string;
  status: DeviceStatus | null;
  switches: number;
  superseded_at: string | Date | null;
}

const DEVICE_COLUMNS = `attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash, status, switches, superseded_at`;

const toDevice = (r: DeviceRow): DeviceRecord => ({
  attemptId: r.attempt_id,
  hash: r.device_hash,
  state: r.state,
  firstSeenAt: iso(r.first_seen_at),
  lastSeenAt: iso(r.last_seen_at),
  ipHmac: r.ip_hmac,
  uaHash: r.ua_hash,
  status: r.status,
  switches: r.switches,
  supersededAt: isoOrNull(r.superseded_at),
});

interface WarningRow {
  id: string;
  contest_id: string;
  attempt_id: string;
  preset: string | null;
  message: string;
  sent_by: string;
  sent_at: string | Date;
  acked_at: string | Date | null;
}

const WARNING_COLUMNS = `id, contest_id, attempt_id, preset, message, sent_by, sent_at, acked_at`;

const toWarning = (r: WarningRow): WarningRecord => ({
  id: r.id,
  contestId: r.contest_id,
  attemptId: r.attempt_id,
  preset: r.preset,
  message: r.message,
  sentBy: r.sent_by,
  sentAt: iso(r.sent_at),
  ackedAt: isoOrNull(r.acked_at),
});

interface PauseRow {
  id: string;
  contest_id: string;
  attempt_id: string | null;
  started_at: string | Date;
  ended_at: string | Date | null;
  reason: string;
  started_by: string;
  ended_by: string | null;
}

const PAUSE_COLUMNS = `id, contest_id, attempt_id, started_at, ended_at, reason, started_by, ended_by`;

const toPause = (r: PauseRow): PauseRecord => ({
  id: r.id,
  contestId: r.contest_id,
  attemptId: r.attempt_id,
  startedAt: iso(r.started_at),
  endedAt: isoOrNull(r.ended_at),
  reason: r.reason,
  startedBy: r.started_by,
  endedBy: r.ended_by,
});

interface ClarificationRow {
  id: string;
  contest_id: string;
  attempt_id: string;
  letter: string | null;
  question: string;
  asked_at: string | Date;
  answer: string | null;
  answered_by: string | null;
  answered_at: string | Date | null;
  to_all: boolean;
}

const CLARIFICATION_COLUMNS = `id, contest_id, attempt_id, letter, question, asked_at, answer, answered_by, answered_at, to_all`;

const toClarification = (r: ClarificationRow): ClarificationRecord => ({
  id: r.id,
  contestId: r.contest_id,
  attemptId: r.attempt_id,
  letter: r.letter,
  question: r.question,
  askedAt: iso(r.asked_at),
  answer: r.answer,
  answeredBy: r.answered_by,
  answeredAt: isoOrNull(r.answered_at),
  toAll: r.to_all,
});

/** A unique index refused the row: the name of the index, or null when it was another error. */
const uniqueIndexOf = (error: unknown): string | null => {
  if (typeof error !== "object" || error === null) return null;
  const e = error as { code?: unknown; constraint?: unknown; message?: unknown };
  if (e.code !== "23505") return null;
  if (typeof e.constraint === "string") return e.constraint;
  const match = typeof e.message === "string" ? /"([a-z_]+)"/.exec(e.message) : null;
  return match?.[1] ?? "";
};

/**
 * The origin's update, written the same way by {@link ContestLiveStore.noteOrigin} and a beat: where the request before
 * this one came from is kept as the "last" place, with when it changed, so the service can tell one change (a network
 * changed) from a change back within a beat (the same device id used from two places, device_cloned).
 */
const ORIGIN_UPDATE = (extra: string) => `
  WITH old AS (
    SELECT ip_hmac, ua_hash, last_ip_hmac, last_ua_hash, switched_at FROM contest_devices
     WHERE org_id = $1 AND attempt_id = $2 AND device_hash = $3 AND state = 'active' FOR UPDATE
  ), moved AS (
    SELECT old.*, (old.ip_hmac, old.ua_hash) IS DISTINCT FROM ($4::text, $5::text) AS changed FROM old
  )
  UPDATE contest_devices d SET
    ip_hmac = $4, ua_hash = $5,
    last_ip_hmac = CASE WHEN moved.changed THEN moved.ip_hmac ELSE d.last_ip_hmac END,
    last_ua_hash = CASE WHEN moved.changed THEN moved.ua_hash ELSE d.last_ua_hash END,
    switched_at  = CASE WHEN moved.changed THEN $6::timestamptz ELSE d.switched_at END,
    switches     = d.switches + CASE WHEN moved.changed THEN 1 ELSE 0 END,
    origin_sealed = CASE WHEN moved.changed AND $7::text IS NOT NULL THEN $7::text ELSE d.origin_sealed END
    ${extra}
    FROM moved
   WHERE d.org_id = $1 AND d.attempt_id = $2 AND d.device_hash = $3 AND d.state = 'active'
  RETURNING moved.changed, moved.ip_hmac AS was_ip, moved.ua_hash AS was_ua, moved.last_ip_hmac, moved.last_ua_hash,
            moved.switched_at AS last_switch, d.switches`;

interface OriginRow {
  changed: boolean;
  was_ip: string;
  was_ua: string;
  last_ip_hmac: string | null;
  last_ua_hash: string | null;
  last_switch: string | Date | null;
  switches: number;
}

const toOrigin = (r: OriginRow, ipHmac: string, uaHash: string): OriginNote => ({
  switched: r.changed,
  ipChanged: r.changed && r.was_ip !== ipHmac,
  uaChanged: r.changed && r.was_ua !== uaHash,
  back: r.changed && r.last_ip_hmac === ipHmac && r.last_ua_hash === uaHash,
  previousSwitchAt: isoOrNull(r.last_switch),
  switches: r.switches,
});

/** The registration of each attempt, as the live side reads it. */
const ENTRANT_SELECT = `
  SELECT r.id AS registration_id, r.contest_id, r.learner_id, l.name AS learner_name, r.display_name, r.state, r.attempt_id
    FROM contest_registrations r JOIN learners l ON l.id = r.learner_id`;

interface EntrantRow {
  registration_id: string;
  contest_id: string;
  learner_id: string;
  learner_name: string;
  display_name: string;
  state: ContestLiveEntrant["state"];
  attempt_id: string | null;
}

const toEntrant = (r: EntrantRow): ContestLiveEntrant => ({
  registrationId: r.registration_id,
  contestId: r.contest_id,
  learnerId: r.learner_id,
  learnerName: r.learner_name,
  displayName: r.display_name,
  state: r.state,
  attemptId: r.attempt_id,
});

/** A registration as the candidate drawer shows it (§3.3 A6): the account, the choices made, where it stands. */
export interface RegistrationView {
  readonly id: string;
  readonly contestId: string;
  readonly learnerId: string;
  readonly learnerName: string;
  readonly learnerEmail: string;
  readonly displayName: string;
  readonly state: "registered" | "withdrawn" | "disqualified";
  readonly adultDeclared: boolean;
  readonly birthYear: number | null;
  /** The latest guardian's consent, for a learner under 18; "none" for an adult. */
  readonly guardian: "none" | "pending" | "given" | "refused" | "expired" | "revoked";
  readonly eligibilityBasis: string;
  readonly registeredAt: string;
  readonly withdrawnAt: string | null;
  readonly checkedAt: string | null;
  readonly checkResult: Readonly<Record<string, unknown>> | null;
  readonly attemptId: string | null;
  readonly disqualifiedBy: string | null;
  readonly disqualifiedAt: string | null;
  readonly disqualifiedReason: string | null;
}

/** A submission's verdict, without its code, for the drawer (contest_submissions). */
export interface VerdictRow {
  readonly id: string;
  readonly seq: number;
  readonly letter: string;
  readonly at: string;
  readonly language: string;
  readonly verdict: string;
  readonly passed: number | null;
  readonly total: number | null;
  readonly score: number | null;
  readonly afterEnd: boolean;
  readonly voidedAt: string | null;
}

/** The phone's latest link of an attempt (contest_eye_links), for the drawer. */
export interface EyeRow {
  readonly state: "waiting" | "claimed" | "paired" | "lost" | "revoked" | "expired";
  readonly phoneLabel: string | null;
  readonly claimedAt: string | null;
  readonly confirmedAt: string | null;
  readonly lastPhotoAt: string | null;
}

export class ContestLiveStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- the contest and who is in it ----------------------------------------------------------------------------------

  async contest(scope: Scope, contestId: string): Promise<LiveContest | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ContestRow>(`SELECT ${CONTEST_COLUMNS} FROM exam_contests WHERE org_id = $1 AND id = $2`, [scope.orgId, contestId]);
      return rows[0] === undefined ? null : toContest(rows[0]);
    });
  }

  /** The contest an exam is run for; null for every exam that is not a contest's. */
  async contestOfExam(scope: Scope, examId: string): Promise<LiveContest | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ContestRow>(`SELECT ${CONTEST_COLUMNS} FROM exam_contests WHERE org_id = $1 AND exam_id = $2`, [scope.orgId, examId]);
      return rows[0] === undefined ? null : toContest(rows[0]);
    });
  }

  /** The contests the sweep has work in: scheduled, live, ended (§2.5). Staff's scope. */
  async running(scope: Scope): Promise<readonly LiveContest[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<ContestRow>(
          `SELECT ${CONTEST_COLUMNS} FROM exam_contests WHERE org_id = $1 AND state IN ('scheduled', 'live', 'ended') ORDER BY starts_at, id`,
          [scope.orgId],
        )
      ).map(toContest),
    );
  }

  /**
   * Move a contest from one state to the next (§2.5), only from where it was read: null when it had moved already (by
   * another process, or a person), or (`unlessPaused`, the sweep's) while any pause in it is open, the whole contest's or
   * one attempt's (§5.6: a paused clock does not run out). `ended` records who ended it (null: the clock) and why.
   * Ending or cancelling a contest ends every pause still open in it, by the same person (or "system"), in the same
   * transaction: nothing waits on a resume that can no longer come.
   */
  async advance(
    scope: Scope,
    contestId: string,
    from: ContestState,
    to: ContestState,
    at: Date,
    ended: { readonly by: string | null; readonly reason: string | null } | null = null,
    options: { readonly unlessPaused?: boolean } = {},
  ): Promise<LiveContest | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ContestRow>(
        `UPDATE exam_contests SET state = $4, updated_at = $5,
                ended_by = CASE WHEN $6 THEN $7 ELSE ended_by END,
                ended_at = CASE WHEN $6 THEN $5::timestamptz ELSE ended_at END,
                end_reason = CASE WHEN $6 THEN $8 ELSE end_reason END,
                paused_at = CASE WHEN $4 IN ('ended', 'reviewing', 'published', 'cancelled') THEN NULL ELSE paused_at END
          WHERE org_id = $1 AND id = $2 AND state = $3
            AND (NOT $9 OR NOT EXISTS (SELECT 1 FROM contest_pauses p WHERE p.org_id = $1 AND p.contest_id = $2 AND p.ended_at IS NULL))
        RETURNING ${CONTEST_COLUMNS}`,
        [scope.orgId, contestId, from, to, at.toISOString(), ended !== null, ended?.by ?? null, ended?.reason ?? null, options.unlessPaused === true],
      );
      if (rows[0] === undefined) return null;
      if (to === "ended" || to === "cancelled") {
        await tx.query(
          `UPDATE contest_pauses SET ended_at = GREATEST($3::timestamptz, started_at), ended_by = $4
            WHERE org_id = $1 AND contest_id = $2 AND ended_at IS NULL`,
          [scope.orgId, contestId, at.toISOString(), ended?.by ?? "system"],
        );
      }
      return toContest(rows[0]);
    });
  }

  /** The registration an attempt was entered by; null when the attempt is not a contest's. */
  async entrantOfAttempt(scope: Scope, attemptId: string): Promise<ContestLiveEntrant | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<EntrantRow>(`${ENTRANT_SELECT} WHERE r.org_id = $1 AND r.attempt_id = $2`, [scope.orgId, attemptId]);
      return rows[0] === undefined ? null : toEntrant(rows[0]);
    });
  }

  /** Every registration of a contest that entered (has an attempt), withdrawn or not. Staff's scope. */
  async entrants(scope: Scope, contestId: string): Promise<readonly ContestLiveEntrant[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<EntrantRow>(`${ENTRANT_SELECT} WHERE r.org_id = $1 AND r.contest_id = $2 AND r.attempt_id IS NOT NULL ORDER BY r.registered_at, r.id`, [
          scope.orgId,
          contestId,
        ])
      ).map(toEntrant),
    );
  }

  /**
   * The attempts of a contest still open (not submitted, graded or voided, by their ledgers) and of a registration not
   * disqualified: whom a pause, an extension and the sweep's signals are for.
   */
  async openAttempts(scope: Scope, contestId: string): Promise<readonly string[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ attempt_id: string }>(
          `SELECT r.attempt_id FROM contest_registrations r
            WHERE r.org_id = $1 AND r.contest_id = $2 AND r.attempt_id IS NOT NULL AND r.state <> 'disqualified'
              AND coalesce(${lifecycleSql("r.org_id", "r.attempt_id")}, 'attempt_reopened') = 'attempt_reopened'
            ORDER BY r.attempt_id`,
          [scope.orgId, contestId],
        )
      ).map((r) => r.attempt_id),
    );
  }

  /** An attempt's registration as the drawer shows it; null when the attempt is not a contest's. */
  async registrationView(scope: Scope, attemptId: string): Promise<RegistrationView | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        id: string;
        contest_id: string;
        learner_id: string;
        learner_name: string;
        learner_email: string;
        display_name: string;
        state: RegistrationView["state"];
        adult_declared: boolean;
        birth_year: number | null;
        guardian: RegistrationView["guardian"] | null;
        eligibility_basis: string;
        registered_at: string | Date;
        withdrawn_at: string | Date | null;
        checked_at: string | Date | null;
        check_result: Record<string, unknown> | null;
        attempt_id: string | null;
        disqualified_by: string | null;
        disqualified_at: string | Date | null;
        disqualified_reason: string | null;
      }>(
        `SELECT r.id, r.contest_id, r.learner_id, l.name AS learner_name, l.email AS learner_email, r.display_name, r.state, r.adult_declared,
                r.birth_year, r.eligibility_basis, r.registered_at, r.withdrawn_at, r.checked_at, r.check_result, r.attempt_id,
                r.disqualified_by, r.disqualified_at, r.disqualified_reason,
                (SELECT g.state FROM contest_guardian_consents g WHERE g.org_id = r.org_id AND g.registration_id = r.id
                  ORDER BY g.created_at DESC LIMIT 1) AS guardian
           FROM contest_registrations r JOIN learners l ON l.id = r.learner_id
          WHERE r.org_id = $1 AND r.attempt_id = $2`,
        [scope.orgId, attemptId],
      );
      const r = rows[0];
      if (r === undefined) return null;
      return {
        id: r.id,
        contestId: r.contest_id,
        learnerId: r.learner_id,
        learnerName: r.learner_name,
        learnerEmail: r.learner_email,
        displayName: r.display_name,
        state: r.state,
        adultDeclared: r.adult_declared,
        birthYear: r.birth_year,
        guardian: r.adult_declared ? "none" : (r.guardian ?? "none"),
        eligibilityBasis: r.eligibility_basis,
        registeredAt: iso(r.registered_at),
        withdrawnAt: isoOrNull(r.withdrawn_at),
        checkedAt: isoOrNull(r.checked_at),
        checkResult: r.check_result,
        attemptId: r.attempt_id,
        disqualifiedBy: r.disqualified_by,
        disqualifiedAt: isoOrNull(r.disqualified_at),
        disqualifiedReason: r.disqualified_reason,
      };
    });
  }

  /** An attempt's submissions in a contest, oldest first, by their verdicts alone (never the code). */
  async verdicts(scope: Scope, contestId: string, attemptId: string): Promise<readonly VerdictRow[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<{
          id: string;
          seq: string | number;
          letter: string;
          at: string | Date;
          language: string;
          verdict: string;
          passed: number | null;
          total: number | null;
          score: string | number | null;
          after_end: boolean;
          voided_at: string | Date | null;
        }>(
          `SELECT id, seq, letter, at, language, verdict, passed, total, score, after_end, voided_at FROM contest_submissions
            WHERE org_id = $1 AND contest_id = $2 AND attempt_id = $3 ORDER BY seq`,
          [scope.orgId, contestId, attemptId],
        )
      ).map((r) => ({
        id: r.id,
        seq: Number(r.seq),
        letter: r.letter,
        at: iso(r.at),
        language: r.language,
        verdict: r.verdict,
        passed: r.passed,
        total: r.total,
        score: r.score === null ? null : Number(r.score),
        afterEnd: r.after_end,
        voidedAt: isoOrNull(r.voided_at),
      })),
    );
  }

  /** The phone's latest link of an attempt; null when it never had one. */
  async eyeOf(scope: Scope, attemptId: string): Promise<EyeRow | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        state: EyeRow["state"];
        phone_label: string | null;
        claimed_at: string | Date | null;
        confirmed_at: string | Date | null;
        last_photo_at: string | Date | null;
      }>(
        `SELECT state, phone_label, claimed_at, confirmed_at, last_photo_at FROM contest_eye_links
          WHERE org_id = $1 AND attempt_id = $2 ORDER BY created_at DESC, id DESC LIMIT 1`,
        [scope.orgId, attemptId],
      );
      const r = rows[0];
      return r === undefined
        ? null
        : { state: r.state, phoneLabel: r.phone_label, claimedAt: isoOrNull(r.claimed_at), confirmedAt: isoOrNull(r.confirmed_at), lastPhotoAt: isoOrNull(r.last_photo_at) };
    });
  }

  /** The lock's facts about an attempt (§5.9 step 3), in one read. */
  async lockFacts(scope: Scope, attemptId: string): Promise<LockFacts> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        registration: LockFacts["registration"];
        active: { hash: string; ip_hmac: string; ua_hash: string } | null;
        devices: string | number;
        released: string[] | null;
      }>(
        `SELECT (SELECT state FROM contest_registrations WHERE org_id = $1 AND attempt_id = $2) AS registration,
                (SELECT json_build_object('hash', device_hash, 'ip_hmac', ip_hmac, 'ua_hash', ua_hash) FROM contest_devices
                  WHERE org_id = $1 AND attempt_id = $2 AND state = 'active') AS active,
                (SELECT count(*) FROM contest_devices WHERE org_id = $1 AND attempt_id = $2) AS devices,
                (SELECT array_agg(device_hash ORDER BY device_hash) FROM contest_devices WHERE org_id = $1 AND attempt_id = $2 AND state = 'released') AS released`,
        [scope.orgId, attemptId],
      );
      const active = rows[0]?.active ?? null;
      return {
        registration: rows[0]?.registration ?? null,
        activeHash: active?.hash ?? null,
        devices: num(rows[0]?.devices),
        released: rows[0]?.released ?? [],
        activePlace: active === null ? null : { ipHmac: active.ip_hmac, uaHash: active.ua_hash },
      };
    });
  }

  /** The attempt's data key, wrapped (attempt_keys): the service seals an address and browser under it. Null once erased. */
  async wrappedKey(scope: Scope, attemptId: string): Promise<string | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ wrapped_key: string | null }>(`SELECT wrapped_key FROM attempt_keys WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]);
      return rows[0]?.wrapped_key ?? null;
    });
  }

  // --- devices ------------------------------------------------------------------------------------------------------

  /**
   * Claim the attempt for a device (§5.9 step 2), in one transaction: the same device again is "ok"; another active
   * one heard from within `staleMs` is "in_use" unless `takeover`, which supersedes it ("took_over"); one silent for
   * longer is superseded quietly ("changed"). With no device in use, a device other than one the attempt ran on before
   * is "changed" too.
   */
  async claimDevice(scope: Scope, attemptId: string, device: DeviceSeen, takeover: boolean, staleMs: number): Promise<DeviceClaim> {
    return withScope(this.#sql, scope, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`contest-device:${scope.orgId}/${attemptId}`]);
      const rows = await tx.query<DeviceRow & { first: boolean }>(
        `SELECT ${DEVICE_COLUMNS}, false AS first FROM contest_devices WHERE org_id = $1 AND attempt_id = $2 ORDER BY last_seen_at DESC`,
        [scope.orgId, attemptId],
      );
      const at = device.at.getTime();
      const active = rows.find((r) => r.state === "active");
      let outcome: "ok" | "took_over" | "changed";
      if (active !== undefined && active.device_hash === device.hash) {
        outcome = "ok";
      } else if (active !== undefined) {
        const fresh = at - new Date(active.last_seen_at).getTime() < staleMs;
        if (fresh && !takeover) {
          return {
            outcome: "in_use",
            other: { since: iso(active.first_seen_at), lastSeenAt: iso(active.last_seen_at), sameNetwork: active.ip_hmac === device.ipHmac },
          };
        }
        await tx.query(`UPDATE contest_devices SET state = 'superseded', superseded_at = $4 WHERE org_id = $1 AND attempt_id = $2 AND device_hash = $3`, [
          scope.orgId,
          attemptId,
          active.device_hash,
          device.at.toISOString(),
        ]);
        outcome = fresh ? "took_over" : "changed";
      } else {
        outcome = rows.some((r) => r.device_hash !== device.hash) ? "changed" : "ok";
      }
      const claimed = await tx.query<DeviceRow>(
        `INSERT INTO contest_devices (org_id, attempt_id, device_hash, state, first_seen_at, last_seen_at, ip_hmac, ua_hash, origin_sealed)
         VALUES ($1, $2, $3, 'active', $4, $4, $5, $6, $7)
         ON CONFLICT (org_id, attempt_id, device_hash) DO UPDATE SET
           state = 'active', superseded_at = NULL, last_seen_at = GREATEST(contest_devices.last_seen_at, EXCLUDED.last_seen_at),
           ip_hmac = EXCLUDED.ip_hmac, ua_hash = EXCLUDED.ua_hash,
           origin_sealed = COALESCE(EXCLUDED.origin_sealed, contest_devices.origin_sealed)
         RETURNING ${DEVICE_COLUMNS}`,
        [scope.orgId, attemptId, device.hash, device.at.toISOString(), device.ipHmac, device.uaHash, device.originSealed ?? null],
      );
      return { outcome, device: toDevice(claimed[0]!) };
    });
  }

  async activeDevice(scope: Scope, attemptId: string): Promise<DeviceRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<DeviceRow>(`SELECT ${DEVICE_COLUMNS} FROM contest_devices WHERE org_id = $1 AND attempt_id = $2 AND state = 'active'`, [
        scope.orgId,
        attemptId,
      ]);
      return rows[0] === undefined ? null : toDevice(rows[0]);
    });
  }

  /** A beat from the active device: when, and what the page said. False when this device is not the active one. */
  async touchDevice(scope: Scope, attemptId: string, deviceHash: string, status: DeviceStatus, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `UPDATE contest_devices SET last_seen_at = GREATEST(last_seen_at, $4), status = $5
          WHERE org_id = $1 AND attempt_id = $2 AND device_hash = $3 AND state = 'active' RETURNING device_hash`,
        [scope.orgId, attemptId, deviceHash, at.toISOString(), JSON.stringify(status)],
      );
      return rows.length > 0;
    });
  }

  /**
   * Note where this request came from (§5.9 step 4); the service calls A → B → A within one beat device_cloned. With
   * `originSealed`, a change of place also keeps the places so far, sealed by the service. Null when the device is not
   * the attempt's active one.
   */
  async noteOrigin(
    scope: Scope,
    attemptId: string,
    deviceHash: string,
    ipHmac: string,
    uaHash: string,
    at: Date,
    originSealed: string | null = null,
  ): Promise<OriginNote | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<OriginRow>(ORIGIN_UPDATE(""), [scope.orgId, attemptId, deviceHash, ipHmac, uaHash, at.toISOString(), originSealed]);
      return rows[0] === undefined ? null : toOrigin(rows[0], ipHmac, uaHash);
    });
  }

  /** Keep a device's places so far, sealed by the service under the attempt's key: after a change of place. */
  async sealOrigins(scope: Scope, attemptId: string, deviceHash: string, sealed: string): Promise<void> {
    await withScope(this.#sql, scope, (tx) =>
      tx.query(`UPDATE contest_devices SET origin_sealed = $4 WHERE org_id = $1 AND attempt_id = $2 AND device_hash = $3`, [scope.orgId, attemptId, deviceHash, sealed]),
    );
  }

  /** The addresses and browsers a device ran from, sealed (the service opens them for attempt:review). */
  async sealedOrigins(scope: Scope, attemptId: string): Promise<readonly { readonly hash: string; readonly sealed: string | null; readonly firstSeenAt: string }[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ device_hash: string; origin_sealed: string | null; first_seen_at: string | Date }>(
          `SELECT device_hash, origin_sealed, first_seen_at FROM contest_devices WHERE org_id = $1 AND attempt_id = $2 ORDER BY first_seen_at, device_hash`,
          [scope.orgId, attemptId],
        )
      ).map((r) => ({ hash: r.device_hash, sealed: r.origin_sealed, firstSeenAt: iso(r.first_seen_at) })),
    );
  }

  /**
   * The attempt closed for good (voided, disqualified): its device stops being the attempt's. The session lock hands
   * the attempt to no device by itself after this, and lets a released device's page read where the attempt stands.
   */
  async releaseDevices(scope: Scope, attemptId: string, at: Date): Promise<number> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `UPDATE contest_devices SET state = 'released', last_seen_at = GREATEST(last_seen_at, $3)
          WHERE org_id = $1 AND attempt_id = $2 AND state = 'active' RETURNING device_hash`,
        [scope.orgId, attemptId, at.toISOString()],
      );
      return rows.length;
    });
  }

  /** Every device an attempt ran on, oldest first, for the candidate drawer and the export. */
  async devices(scope: Scope, attemptId: string): Promise<readonly DeviceRecord[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<DeviceRow>(`SELECT ${DEVICE_COLUMNS} FROM contest_devices WHERE org_id = $1 AND attempt_id = $2 ORDER BY first_seen_at, device_hash`, [
          scope.orgId,
          attemptId,
        ])
      ).map(toDevice),
    );
  }

  /** The active device of each open attempt of a contest, for the sweep's signals. Staff's scope. */
  async sweepDevices(scope: Scope, attemptIds: readonly string[]): Promise<readonly SweepDevice[]> {
    if (attemptIds.length === 0) return [];
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ attempt_id: string; first_seen_at: string | Date; last_seen_at: string | Date; status: SweepDevice["status"] }>(
          `SELECT attempt_id, first_seen_at, last_seen_at, status FROM contest_devices
            WHERE org_id = $1 AND attempt_id = ANY($2::text[]) AND state = 'active'`,
          [scope.orgId, attemptIds],
        )
      ).map((r) => ({ attemptId: r.attempt_id, firstSeenAt: iso(r.first_seen_at), lastSeenAt: iso(r.last_seen_at), status: r.status })),
    );
  }

  // --- the beat (§5.4) ------------------------------------------------------------------------------------------------

  /**
   * One beat, in one statement (§5.4: 2,000 beats in 15 s): the device's time, status and origin (only if it is the
   * active one) and the attempt's last-seen time, written by data-modifying parts of the statement, and what the page is
   * told back (warnings not yet read, a pause, answers, the phone, the server's open offline span, the ledger's head,
   * the registration's state). `faceAt` in the status is the server's: when a beat last said anything of the face,
   * kept across beats that say nothing.
   */
  async beat(
    scope: Scope,
    beat: {
      readonly attemptId: string;
      readonly contestId: string;
      readonly deviceHash: string;
      readonly status: DeviceStatus;
      readonly ipHmac: string;
      readonly uaHash: string;
      readonly at: Date;
    },
  ): Promise<BeatFacts> {
    return withScope(this.#sql, scope, async (tx) => {
      const at = beat.at.toISOString();
      const faceSaid = beat.status.face !== undefined && beat.status.face !== null;
      const rows = await tx.query<
        OriginRow & {
          warnings: WarningRow[];
          paused: boolean;
          answered: string | number;
          offline_since: string | Date | null;
          ledger_seq: string | number | null;
          registration: BeatFacts["registration"];
          eye: { state: string; phone_label: string | null; last_photo_at: string | null } | null;
        }
      >(
        `WITH old AS (
           SELECT ip_hmac, ua_hash, last_ip_hmac, last_ua_hash, switched_at FROM contest_devices
            WHERE org_id = $1 AND attempt_id = $2 AND device_hash = $3 AND state = 'active' FOR UPDATE
         ), moved AS (
           SELECT old.*, (old.ip_hmac, old.ua_hash) IS DISTINCT FROM ($4::text, $5::text) AS changed FROM old
         ), dev AS (
           UPDATE contest_devices d SET
             ip_hmac = $4, ua_hash = $5,
             last_ip_hmac = CASE WHEN moved.changed THEN moved.ip_hmac ELSE d.last_ip_hmac END,
             last_ua_hash = CASE WHEN moved.changed THEN moved.ua_hash ELSE d.last_ua_hash END,
             switched_at  = CASE WHEN moved.changed THEN $6::timestamptz ELSE d.switched_at END,
             switches     = d.switches + CASE WHEN moved.changed THEN 1 ELSE 0 END,
             last_seen_at = GREATEST(d.last_seen_at, $6::timestamptz),
             status = $7::jsonb || CASE WHEN $8 THEN jsonb_build_object('faceAt', $9::text)
                                        WHEN d.status ? 'faceAt' THEN jsonb_build_object('faceAt', d.status->'faceAt')
                                        ELSE '{}'::jsonb END
             FROM moved
            WHERE d.org_id = $1 AND d.attempt_id = $2 AND d.device_hash = $3 AND d.state = 'active'
           RETURNING moved.changed, moved.ip_hmac AS was_ip, moved.ua_hash AS was_ua, moved.last_ip_hmac, moved.last_ua_hash,
                     moved.switched_at AS last_switch, d.switches
         ), touched AS (
           UPDATE attempts SET last_seen_at = $6::timestamptz WHERE org_id = $1 AND id = $2 AND EXISTS (SELECT 1 FROM dev) RETURNING id
         )
         SELECT dev.*,
           (SELECT coalesce(json_agg(w ORDER BY w.sent_at, w.id), '[]'::json) FROM (
              SELECT ${WARNING_COLUMNS} FROM contest_warnings WHERE org_id = $1 AND attempt_id = $2 AND acked_at IS NULL) w) AS warnings,
           EXISTS (SELECT 1 FROM contest_pauses WHERE org_id = $1 AND contest_id = $10 AND ended_at IS NULL
                     AND (attempt_id IS NULL OR attempt_id = $2)) AS paused,
           (SELECT count(*) FROM contest_clarifications WHERE org_id = $1 AND attempt_id = $2 AND answered_at IS NOT NULL AND NOT to_all) AS answered,
           (SELECT open_since FROM proctor_event_counts WHERE org_id = $1 AND attempt_id = $2 AND kind = 'offline.server') AS offline_since,
           (SELECT coalesce(max(seq), -1) FROM exam_ledger WHERE org_id = $1 AND attempt_id = $2) AS ledger_seq,
           (SELECT state FROM contest_registrations WHERE org_id = $1 AND attempt_id = $2) AS registration,
           (SELECT json_build_object('state', state, 'phone_label', phone_label, 'last_photo_at', last_photo_at) FROM contest_eye_links
             WHERE org_id = $1 AND attempt_id = $2 AND state IN ('waiting', 'claimed', 'paired', 'lost')
             ORDER BY created_at DESC LIMIT 1) AS eye
           FROM dev, (SELECT count(*) FROM touched) t`,
        [scope.orgId, beat.attemptId, beat.deviceHash, beat.ipHmac, beat.uaHash, at, JSON.stringify(beat.status), faceSaid, at, beat.contestId],
      );
      const f = rows[0];
      if (f === undefined) {
        return { active: false, origin: null, warnings: [], paused: false, answered: 0, offlineSince: null, ledgerSeq: 0, registration: null, eye: null };
      }
      return {
        active: true,
        origin: toOrigin(f, beat.ipHmac, beat.uaHash),
        warnings: f.warnings.map(toWarning),
        paused: f.paused,
        answered: num(f.answered),
        offlineSince: isoOrNull(f.offline_since),
        ledgerSeq: num(f.ledger_seq),
        registration: f.registration,
        eye: f.eye === null ? null : { state: f.eye.state, phoneLabel: f.eye.phone_label, lastPhotoAt: f.eye.last_photo_at === null ? null : iso(f.eye.last_photo_at) },
      };
    });
  }

  /** What changes slowly for everyone in a contest: announcements, answers to all, the board's version. */
  async totals(scope: Scope, contestId: string, examId: string): Promise<ContestTotals> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ announcements: string | number; to_all: string | number; max_seq: string | number | null; judged: string | number; voided: string | number }>(
        `SELECT (SELECT count(*) FROM announcements WHERE org_id = $1 AND exam_id = $3) AS announcements,
                (SELECT count(*) FROM contest_clarifications WHERE org_id = $1 AND contest_id = $2 AND to_all) AS to_all,
                s.max_seq, s.judged, s.voided
           FROM (SELECT max(seq) AS max_seq, count(*) FILTER (WHERE verdict <> 'pending') AS judged, count(*) FILTER (WHERE voided_at IS NOT NULL) AS voided
                   FROM contest_submissions WHERE org_id = $1 AND contest_id = $2) s`,
        [scope.orgId, contestId, examId],
      );
      const r = rows[0]!;
      return { announcements: num(r.announcements), answeredToAll: num(r.to_all), boardVersion: `${num(r.max_seq)}.${num(r.judged)}.${num(r.voided)}` };
    });
  }

  /** An announcement to everyone in the contest's exam (announcements, 0008): 500 characters at most. */
  async announce(scope: Scope, announcement: { readonly id: string; readonly examId: string; readonly message: string; readonly authorName: string; readonly at: Date }): Promise<void> {
    await withScope(this.#sql, scope, (tx) =>
      tx.query(`INSERT INTO announcements (org_id, id, exam_id, message, author_name, created_at) VALUES ($1, $2, $3, $4, $5, $6)`, [
        scope.orgId,
        announcement.id,
        announcement.examId,
        announcement.message,
        announcement.authorName,
        announcement.at.toISOString(),
      ]),
    );
  }

  // --- the wall ---------------------------------------------------------------------------------------------------------

  /**
   * A page of the live wall (§3.3 A5) in one query: each registration that has not withdrawn, its device and beat,
   * the latest photo of each kind, counts and warnings, open cases and how far it has got; those needing a look first
   * when sorted so. `attention`: an open attempt silent past `staleMs`, out of full screen or its tab, its camera or
   * screen off where the contest takes them, no face or more than one, or with an open case.
   */
  async wall(scope: Scope, contestId: string, query: WallQuery): Promise<{ readonly rows: readonly WallTileRow[]; readonly total: number }> {
    const order = {
      attention: "attention DESC, (attempt_id IS NULL), last_seen_at ASC NULLS FIRST, lower(display_name), registration_id",
      name: "lower(display_name), registration_id",
      solved: "solved DESC, score DESC NULLS LAST, lower(display_name), registration_id",
      last_seen: "last_seen_at ASC NULLS FIRST, lower(display_name), registration_id",
    }[query.sort];
    const where = {
      all: "true",
      attention: "attention",
      offline: "open AND (last_seen_at IS NULL OR last_seen_at < $4::timestamptz)",
      flagged: "(open_cases > 0 OR signalled)",
    }[query.filter];
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        registration_id: string;
        attempt_id: string | null;
        display_name: string;
        learner_name: string;
        device_state: DeviceState | null;
        last_seen_at: string | Date | null;
        status: DeviceStatus | null;
        open: boolean;
        closed: boolean;
        paused: boolean;
        unacked: string | number;
        open_cases: string | number;
        solved: string | number;
        score: string | number | null;
        attention: boolean;
        total: string | number;
        latest: Record<string, { id: string; taken_at: string }> | null;
        counts: Record<string, number> | null;
      }>(
        `WITH regs AS (
           SELECT r.id AS registration_id, r.attempt_id, r.display_name, l.name AS learner_name,
                  d.state AS device_state, d.last_seen_at, d.status,
                  CASE WHEN r.attempt_id IS NULL THEN NULL ELSE ${lifecycleSql("r.org_id", "r.attempt_id")} END AS lifecycle,
                  EXISTS (SELECT 1 FROM contest_pauses p WHERE p.org_id = r.org_id AND p.contest_id = r.contest_id AND p.ended_at IS NULL
                            AND (p.attempt_id IS NULL OR p.attempt_id = r.attempt_id)) AS paused,
                  (SELECT count(*) FROM contest_warnings w WHERE w.org_id = r.org_id AND w.attempt_id = r.attempt_id AND w.acked_at IS NULL) AS unacked,
                  (SELECT count(*) FROM integrity_cases c WHERE c.org_id = r.org_id AND c.attempt_id = r.attempt_id AND c.state = 'open') AS open_cases,
                  (SELECT count(DISTINCT s.letter) FROM contest_submissions s WHERE s.org_id = r.org_id AND s.contest_id = r.contest_id
                      AND s.attempt_id = r.attempt_id AND s.verdict = 'accepted' AND s.voided_at IS NULL) AS solved,
                  (SELECT sum(b.best) FROM (SELECT max(s.score) AS best FROM contest_submissions s WHERE s.org_id = r.org_id AND s.contest_id = r.contest_id
                      AND s.attempt_id = r.attempt_id AND s.voided_at IS NULL AND s.score IS NOT NULL GROUP BY s.letter) b) AS score,
                  EXISTS (SELECT 1 FROM proctor_event_counts k WHERE k.org_id = r.org_id AND k.attempt_id = r.attempt_id
                            AND k.kind = ANY($3::text[]) AND k.n > 0) AS signalled
             FROM contest_registrations r
             JOIN learners l ON l.id = r.learner_id
             LEFT JOIN contest_devices d ON d.org_id = r.org_id AND d.attempt_id = r.attempt_id AND d.state = 'active'
            WHERE r.org_id = $1 AND r.contest_id = $2 AND r.state <> 'withdrawn'
         ), shaped AS (
           SELECT regs.*,
                  attempt_id IS NOT NULL AND lifecycle IS DISTINCT FROM 'attempt_submitted' AND lifecycle IS DISTINCT FROM 'attempt_graded'
                    AND lifecycle IS DISTINCT FROM 'attempt_voided' AS open,
                  lifecycle IN ('attempt_submitted', 'attempt_graded', 'attempt_voided') AS closed
             FROM regs
         ), judged AS (
           SELECT shaped.*,
                  open AND (
                    last_seen_at IS NULL OR last_seen_at < $4::timestamptz
                    OR status->>'fullscreen' = 'false' OR status->>'visible' = 'false'
                    OR ($5 AND status->>'cameraOn' = 'false') OR ($6 AND status->>'screenShare' = 'false')
                    OR status->>'face' IN ('none', 'many')
                    OR open_cases > 0
                  ) AS attention
             FROM shaped
         ), page AS (
           SELECT judged.*, count(*) OVER () AS total FROM judged WHERE ${where}
            ORDER BY ${order} LIMIT $7 OFFSET $8
         )
         SELECT page.*,
                (SELECT json_object_agg(m.kind, json_build_object('id', m.id, 'taken_at', m.taken_at)) FROM (
                   SELECT DISTINCT ON (kind) kind, id, taken_at FROM proctor_media
                    WHERE org_id = $1 AND attempt_id = page.attempt_id AND kind IN ('snapshot', 'screen', 'phone')
                    ORDER BY kind, taken_at DESC, id DESC) m) AS latest,
                (SELECT json_object_agg(k.kind, k.n) FROM proctor_event_counts k WHERE k.org_id = $1 AND k.attempt_id = page.attempt_id) AS counts
           FROM page
          ORDER BY ${order}`,
        [
          scope.orgId,
          contestId,
          query.signals,
          new Date(query.now.getTime() - query.staleMs).toISOString(),
          query.camera,
          query.screen,
          query.size,
          (query.page - 1) * query.size,
        ],
      );
      const stale = query.now.getTime() - query.staleMs;
      const tiles = rows.map((r): WallTileRow => {
        const seen = r.last_seen_at === null ? null : new Date(r.last_seen_at).getTime();
        const status: TileStatus =
          r.attempt_id === null
            ? "not_started"
            : r.closed
              ? "submitted"
              : r.paused
                ? "paused"
                : seen === null || seen < stale
                  ? "offline"
                  : r.status?.visible === false || r.status?.focus === false
                    ? "away"
                    : "online";
        const latest: Partial<Record<AnyMediaKind, { id: string; takenAt: string }>> = {};
        for (const [kind, m] of Object.entries(r.latest ?? {})) latest[kind as AnyMediaKind] = { id: m.id, takenAt: iso(m.taken_at) };
        return {
          attemptId: r.attempt_id ?? "",
          registrationId: r.registration_id,
          displayName: r.display_name,
          learnerName: r.learner_name,
          device: r.device_state === null ? null : { state: r.device_state, lastSeenAt: iso(r.last_seen_at!), status: r.status },
          latest,
          counts: Object.fromEntries(Object.entries(r.counts ?? {}).map(([k, n]) => [k, Number(n)])),
          unackedWarnings: num(r.unacked),
          paused: r.paused,
          openCases: num(r.open_cases),
          status,
          lastSeenAt: isoOrNull(r.last_seen_at),
          letter: typeof r.status?.["letter" as keyof DeviceStatus] === "string" ? (r.status!["letter" as keyof DeviceStatus] as unknown as string) : null,
          solved: num(r.solved),
          score: r.score === null ? null : Number(r.score),
          attention: r.attention,
        };
      });
      return { rows: tiles, total: rows[0] === undefined ? 0 : num(rows[0].total) };
    });
  }

  /** The figures above the wall (§3.3 A5), at `now`. */
  async stats(scope: Scope, contestId: string, now: Date, staleMs: number): Promise<LiveStats> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        live: string | number;
        last_minute: string | number;
        queue: string | number;
        p95: string | number | null;
        errors: string | number;
        open_flags: string | number;
      }>(
        `SELECT
           (SELECT count(*) FROM contest_registrations r JOIN contest_devices d ON d.org_id = r.org_id AND d.attempt_id = r.attempt_id AND d.state = 'active'
             WHERE r.org_id = $1 AND r.contest_id = $2 AND d.last_seen_at >= $3::timestamptz) AS live,
           (SELECT count(*) FROM contest_submissions WHERE org_id = $1 AND contest_id = $2 AND at >= $4::timestamptz - interval '1 minute') AS last_minute,
           (SELECT count(*) FROM contest_submissions WHERE org_id = $1 AND contest_id = $2 AND verdict = 'pending') AS queue,
           (SELECT percentile_cont(0.95) WITHIN GROUP (ORDER BY extract(epoch FROM judged_at - at) * 1000) FROM contest_submissions
             WHERE org_id = $1 AND contest_id = $2 AND judged_at >= $4::timestamptz - interval '5 minutes') AS p95,
           (SELECT count(*) FROM contest_submissions WHERE org_id = $1 AND contest_id = $2 AND verdict = 'judge_error'
               AND judged_at >= $4::timestamptz - interval '10 minutes') AS errors,
           (SELECT count(*) FROM integrity_cases WHERE org_id = $1 AND contest_id = $2 AND state = 'open') AS open_flags`,
        [scope.orgId, contestId, new Date(now.getTime() - staleMs).toISOString(), now.toISOString()],
      );
      const r = rows[0]!;
      return {
        live: num(r.live),
        submissionsLastMinute: num(r.last_minute),
        judgeQueue: num(r.queue),
        judgeP95Ms: r.p95 === null ? null : Math.round(Number(r.p95)),
        errors: num(r.errors),
        openFlags: num(r.open_flags),
      };
    });
  }

  // --- warnings -----------------------------------------------------------------------------------------------------------

  async addWarning(scope: Scope, draft: WarningDraft): Promise<WarningRecord> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<WarningRow>(
        `INSERT INTO contest_warnings (org_id, id, contest_id, attempt_id, preset, message, sent_by, sent_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${WARNING_COLUMNS}`,
        [scope.orgId, draft.id, draft.contestId, draft.attemptId, draft.preset, draft.message, draft.sentBy, draft.at.toISOString()],
      );
      return toWarning(rows[0]!);
    });
  }

  /** An attempt's warnings, oldest first: staff's scope, or the candidate's own. */
  async warnings(scope: Scope, attemptId: string): Promise<readonly WarningRecord[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<WarningRow>(`SELECT ${WARNING_COLUMNS} FROM contest_warnings WHERE org_id = $1 AND attempt_id = $2 ORDER BY sent_at, id`, [
          scope.orgId,
          attemptId,
        ])
      ).map(toWarning),
    );
  }

  /** The candidate read it. False when it is not theirs, or was read already. */
  async ackWarning(scope: Scope, attemptId: string, warningId: string, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `UPDATE contest_warnings SET acked_at = GREATEST($4::timestamptz, sent_at)
          WHERE org_id = $1 AND attempt_id = $2 AND id = $3 AND acked_at IS NULL RETURNING id`,
        [scope.orgId, attemptId, warningId, at.toISOString()],
      );
      return rows.length > 0;
    });
  }

  // --- pauses and the contest's end (§5.6) ------------------------------------------------------------------------------------

  /** Pause the whole contest (attemptId null; exam_contests.paused_at with it) or one attempt. Throws {@link AlreadyPaused}. */
  async startPause(scope: Scope, draft: PauseDraft): Promise<PauseRecord> {
    try {
      return await withScope(this.#sql, scope, async (tx) => {
        const rows = await tx.query<PauseRow>(
          `INSERT INTO contest_pauses (org_id, id, contest_id, attempt_id, started_at, reason, started_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${PAUSE_COLUMNS}`,
          [scope.orgId, draft.id, draft.contestId, draft.attemptId, draft.at.toISOString(), draft.reason, draft.by],
        );
        if (draft.attemptId === null) {
          await tx.query(`UPDATE exam_contests SET paused_at = $3, updated_at = $3 WHERE org_id = $1 AND id = $2`, [scope.orgId, draft.contestId, draft.at.toISOString()]);
        }
        return toPause(rows[0]!);
      });
    } catch (error) {
      if (uniqueIndexOf(error) !== null) throw new AlreadyPaused();
      throw error;
    }
  }

  /** End the open pause; null when there was none. The service gives its minutes back (§5.6). */
  async endPause(scope: Scope, contestId: string, attemptId: string | null, by: string, at: Date): Promise<PauseRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<PauseRow>(
        `UPDATE contest_pauses SET ended_at = GREATEST($4::timestamptz, started_at), ended_by = $5
          WHERE org_id = $1 AND contest_id = $2 AND coalesce(attempt_id, '') = coalesce($3::text, '') AND ended_at IS NULL
        RETURNING ${PAUSE_COLUMNS}`,
        [scope.orgId, contestId, attemptId, at.toISOString(), by],
      );
      if (rows[0] !== undefined && attemptId === null) {
        await tx.query(`UPDATE exam_contests SET paused_at = NULL, updated_at = $3 WHERE org_id = $1 AND id = $2`, [scope.orgId, contestId, at.toISOString()]);
      }
      return rows[0] === undefined ? null : toPause(rows[0]);
    });
  }

  async pauses(scope: Scope, contestId: string): Promise<readonly PauseRecord[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (await tx.query<PauseRow>(`SELECT ${PAUSE_COLUMNS} FROM contest_pauses WHERE org_id = $1 AND contest_id = $2 ORDER BY started_at, id`, [scope.orgId, contestId])).map(
        toPause,
      ),
    );
  }

  /** Move the contest's end (and its exam window's close, which the service moves) `ms` later: a resume, an extension. */
  async extendEnd(scope: Scope, contestId: string, ms: number, at: Date): Promise<{ readonly endsAt: string } | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ ends_at: string | Date }>(
        `UPDATE exam_contests SET ends_at = ends_at + make_interval(secs => $3::double precision / 1000), updated_at = $4
          WHERE org_id = $1 AND id = $2 RETURNING ends_at`,
        [scope.orgId, contestId, ms, at.toISOString()],
      );
      return rows[0] === undefined ? null : { endsAt: iso(rows[0].ends_at) };
    });
  }

  // --- clarifications -------------------------------------------------------------------------------------------------------

  /** A candidate's question, in their attempt's scope. */
  async ask(scope: Scope, draft: ClarificationDraft): Promise<ClarificationRecord> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ClarificationRow>(
        `INSERT INTO contest_clarifications (org_id, id, contest_id, attempt_id, letter, question, asked_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${CLARIFICATION_COLUMNS}`,
        [scope.orgId, draft.id, draft.contestId, draft.attemptId, draft.letter, draft.question, draft.at.toISOString()],
      );
      return toClarification(rows[0]!);
    });
  }

  /** How many an attempt asked (at most 30, §5.2 #84). */
  async asked(scope: Scope, attemptId: string): Promise<number> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ n: string | number }>(`SELECT count(*) AS n FROM contest_clarifications WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]);
      return num(rows[0]?.n);
    });
  }

  /** A contest's questions for staff (unanswered first), or one attempt's own. */
  async clarifications(
    scope: Scope,
    of: { readonly contestId: string; readonly open?: boolean } | { readonly attemptId: string },
  ): Promise<readonly ClarificationRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows =
        "attemptId" in of
          ? await tx.query<ClarificationRow>(`SELECT ${CLARIFICATION_COLUMNS} FROM contest_clarifications WHERE org_id = $1 AND attempt_id = $2 ORDER BY asked_at, id`, [
              scope.orgId,
              of.attemptId,
            ])
          : await tx.query<ClarificationRow>(
              `SELECT ${CLARIFICATION_COLUMNS} FROM contest_clarifications WHERE org_id = $1 AND contest_id = $2 AND ($3::boolean IS NOT TRUE OR answered_at IS NULL)
                ORDER BY answered_at NULLS FIRST, asked_at, id`,
              [scope.orgId, of.contestId, of.open ?? null],
            );
      return rows.map(toClarification);
    });
  }

  /** Answers given to everyone in a contest, oldest first: what every candidate may read beside their own. */
  async answeredToAll(scope: Scope, contestId: string): Promise<readonly ClarificationRecord[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (
        await tx.query<ClarificationRow>(
          `SELECT ${CLARIFICATION_COLUMNS} FROM contest_clarifications WHERE org_id = $1 AND contest_id = $2 AND to_all ORDER BY answered_at, id`,
          [scope.orgId, contestId],
        )
      ).map(toClarification),
    );
  }

  /** Staff's answer, to that attempt or to all; null when there is no such question. */
  async answer(scope: Scope, id: string, answer: string, toAll: boolean, by: string, at: Date): Promise<ClarificationRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ClarificationRow>(
        `UPDATE contest_clarifications SET answer = $3, to_all = $4, answered_by = $5, answered_at = GREATEST($6::timestamptz, asked_at)
          WHERE org_id = $1 AND id = $2 RETURNING ${CLARIFICATION_COLUMNS}`,
        [scope.orgId, id, answer, toAll, by, at.toISOString()],
      );
      return rows[0] === undefined ? null : toClarification(rows[0]);
    });
  }
}
