import type { AnyMediaKind } from "./proctor-store.js";
import type { Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A proctored contest while it runs (docs/learn/CONTEST.md §4.3, §5.6, §5.9, §3.3 A5; migrations 0092, 0093): the
 * device an attempt runs on (the session lock), the live wall, an invigilator's warnings, pauses and extensions,
 * and clarifications.
 *
 * The contract of lane C0a; lane C1b builds it. Until then every method throws. A candidate's requests use their
 * attempt's scope (`candidateScope`), whose row-level security keeps them to their own attempt's rows; the rest is
 * staff's.
 */

const notBuilt = (method: string): never => {
  throw new Error(`ContestLiveStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C1b)`);
};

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

export class ContestLiveStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- devices ------------------------------------------------------------------------------------------------------

  /**
   * Claim the attempt for a device (§5.9 step 2), in one transaction: the same device again is "ok"; another active
   * one heard from within `staleMs` is "in_use" unless `takeover`, which supersedes it ("took_over"); one silent for
   * longer is superseded quietly ("changed").
   */
  claimDevice(scope: Scope, attemptId: string, device: DeviceSeen, takeover: boolean, staleMs: number): Promise<DeviceClaim> {
    return notBuilt("claimDevice");
  }

  activeDevice(scope: Scope, attemptId: string): Promise<DeviceRecord | null> {
    return notBuilt("activeDevice");
  }

  /** A beat from the active device: when, and what the page said. False when this device is not the active one. */
  touchDevice(scope: Scope, attemptId: string, deviceHash: string, status: DeviceStatus, at: Date): Promise<boolean> {
    return notBuilt("touchDevice");
  }

  /** Note where this request came from (§5.9 step 4); the service calls A → B → A within one beat device_cloned. */
  noteOrigin(scope: Scope, attemptId: string, deviceHash: string, ipHmac: string, uaHash: string, at: Date): Promise<OriginNote> {
    return notBuilt("noteOrigin");
  }

  /** The device stops being the attempt's (submitted, disqualified): every request from it is refused from then. */
  releaseDevices(scope: Scope, attemptId: string, at: Date): Promise<number> {
    return notBuilt("releaseDevices");
  }

  /** Every device an attempt ran on, oldest first, for the candidate drawer and the export. */
  devices(scope: Scope, attemptId: string): Promise<readonly DeviceRecord[]> {
    return notBuilt("devices");
  }

  // --- the wall ---------------------------------------------------------------------------------------------------------

  /** A page of the live wall, in one query: devices, the latest photo of each kind, counts and warnings (§3.3 A5). */
  wall(
    scope: Scope,
    contestId: string,
    page: { readonly page: number; readonly size: number; readonly filter: WallFilter; readonly sort: WallSort },
  ): Promise<{ readonly rows: readonly WallRow[]; readonly total: number }> {
    return notBuilt("wall");
  }

  // --- warnings -----------------------------------------------------------------------------------------------------------

  addWarning(scope: Scope, draft: WarningDraft): Promise<WarningRecord> {
    return notBuilt("addWarning");
  }

  /** An attempt's warnings, oldest first: staff's scope, or the candidate's own. */
  warnings(scope: Scope, attemptId: string): Promise<readonly WarningRecord[]> {
    return notBuilt("warnings");
  }

  /** The candidate read it. False when it is not theirs, or was read already. */
  ackWarning(scope: Scope, attemptId: string, warningId: string, at: Date): Promise<boolean> {
    return notBuilt("ackWarning");
  }

  // --- pauses and the contest's end (§5.6) ------------------------------------------------------------------------------------

  /** Pause the whole contest (attemptId null; exam_contests.paused_at with it) or one attempt. Throws {@link AlreadyPaused}. */
  startPause(scope: Scope, draft: PauseDraft): Promise<PauseRecord> {
    return notBuilt("startPause");
  }

  /** End the open pause; null when there was none. The service gives its minutes back (§5.6). */
  endPause(scope: Scope, contestId: string, attemptId: string | null, by: string, at: Date): Promise<PauseRecord | null> {
    return notBuilt("endPause");
  }

  pauses(scope: Scope, contestId: string): Promise<readonly PauseRecord[]> {
    return notBuilt("pauses");
  }

  /** Move the contest's end (and its exam window's close, which the service moves) `ms` later: a resume, an extension. */
  extendEnd(scope: Scope, contestId: string, ms: number, at: Date): Promise<{ readonly endsAt: string } | null> {
    return notBuilt("extendEnd");
  }

  // --- clarifications -------------------------------------------------------------------------------------------------------

  /** A candidate's question, in their attempt's scope. */
  ask(scope: Scope, draft: ClarificationDraft): Promise<ClarificationRecord> {
    return notBuilt("ask");
  }

  /** How many an attempt asked (at most 30, §5.2 #84). */
  asked(scope: Scope, attemptId: string): Promise<number> {
    return notBuilt("asked");
  }

  /** A contest's questions for staff (unanswered first), or one attempt's own. */
  clarifications(
    scope: Scope,
    of: { readonly contestId: string; readonly open?: boolean } | { readonly attemptId: string },
  ): Promise<readonly ClarificationRecord[]> {
    return notBuilt("clarifications");
  }

  /** Staff's answer, to that attempt or to all; null when there is no such question. */
  answer(scope: Scope, id: string, answer: string, toAll: boolean, by: string, at: Date): Promise<ClarificationRecord | null> {
    return notBuilt("answer");
  }
}
