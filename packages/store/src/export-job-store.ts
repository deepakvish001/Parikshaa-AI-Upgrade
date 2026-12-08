import type { OrgId } from "@parikshaa/core";
import type { Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A contest's large downloads, made in the background (docs/learn/CONTEST.md §5.12; contest_export_jobs and
 * contest_export_next(), migration 0095): asked for, taken by a worker of any organisation through the queue
 * function, encrypted under the export's own key into the bucket, ready for seven days and at most three downloads,
 * each one counted as it is taken.
 *
 * The contract of lane C0a; lane C5b builds it. Until then every method throws. Staff only.
 */

const notBuilt = (method: string): never => {
  throw new Error(`ExportJobStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C5b)`);
};

export type ExportKind = "everything" | "code" | "media" | "data" | "candidate";
export type ExportState = "queued" | "running" | "ready" | "failed" | "expired" | "revoked";

export interface ExportJobDraft {
  readonly id: string;
  readonly contestId: string;
  readonly kind: ExportKind;
  /** Only for kind "candidate". */
  readonly attemptId: string | null;
  readonly includeIdPhotos: boolean;
  /** At least 10 characters when ID photos are included (0095). */
  readonly idPhotosReason: string | null;
  readonly requestedBy: string;
  readonly at: Date;
}

export interface ExportJobRecord {
  readonly id: string;
  readonly contestId: string;
  readonly kind: ExportKind;
  readonly attemptId: string | null;
  readonly includeIdPhotos: boolean;
  readonly idPhotosReason: string | null;
  readonly part: number;
  readonly parts: number | null;
  readonly state: ExportState;
  readonly requestedBy: string;
  readonly requestedAt: string;
  readonly startedAt: string | null;
  readonly heartbeatAt: string | null;
  readonly finishedAt: string | null;
  readonly progress: number;
  readonly objectKey: string | null;
  readonly bytes: number | null;
  readonly sha256: string | null;
  readonly wrappedKey: string | null;
  readonly expiresAt: string | null;
  readonly downloads: number;
  readonly maxDownloads: number;
  readonly error: string | null;
}

/** What a finished job wrote: the object, its size and hash, the export's wrapped key, and until when it may be fetched. */
export interface ExportResult {
  readonly objectKey: string;
  readonly bytes: number;
  readonly sha256: string;
  readonly wrappedKey: string;
  readonly parts: number;
  readonly expiresAt: Date;
}

export class ExportJobStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  queue(scope: Scope, draft: ExportJobDraft): Promise<ExportJobRecord> {
    return notBuilt("queue");
  }

  /** Jobs of the organisation queued or running: at most 3 wait at once (§5.3). */
  waiting(scope: Scope): Promise<number> {
    return notBuilt("waiting");
  }

  /** The next job of any organisation for a worker (contest_export_next), or one whose worker went quiet `staleMs` ago. */
  next(now: Date, staleMs: number): Promise<{ readonly orgId: OrgId; readonly id: string } | null> {
    return notBuilt("next");
  }

  /** The worker is still on it; false when the job is no longer running (revoked meanwhile). */
  heartbeat(scope: Scope, id: string, progress: number, at: Date): Promise<boolean> {
    return notBuilt("heartbeat");
  }

  finish(scope: Scope, id: string, result: ExportResult, at: Date): Promise<boolean> {
    return notBuilt("finish");
  }

  fail(scope: Scope, id: string, error: string, at: Date): Promise<boolean> {
    return notBuilt("fail");
  }

  list(scope: Scope, contestId: string): Promise<readonly ExportJobRecord[]> {
    return notBuilt("list");
  }

  get(scope: Scope, id: string): Promise<ExportJobRecord | null> {
    return notBuilt("get");
  }

  /** Take one download of a ready, unexpired job (downloads < max_downloads, then + 1); null when there is none left. */
  takeDownload(scope: Scope, id: string, now: Date): Promise<ExportJobRecord | null> {
    return notBuilt("takeDownload");
  }

  /** Ready jobs past their time: expired, returned so their objects can be deleted. */
  expire(scope: Scope, now: Date): Promise<readonly ExportJobRecord[]> {
    return notBuilt("expire");
  }

  revoke(scope: Scope, id: string, at: Date): Promise<ExportJobRecord | null> {
    return notBuilt("revoke");
  }

  /** Every ready or running job of a contest revoked (an attempt of it erased), returned so their objects can be deleted. */
  revokeForContest(scope: Scope, contestId: string, at: Date): Promise<readonly ExportJobRecord[]> {
    return notBuilt("revokeForContest");
  }
}
