import type { OrgId } from "@parikshaa/core";
import { withScope, type Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A contest's large downloads, made in the background (docs/learn/CONTEST.md §5.12; contest_export_jobs and
 * contest_export_next(), migration 0095): asked for, taken by a worker of any organisation through the queue
 * function, encrypted under the export's own key into the bucket, ready for seven days and at most three downloads,
 * each one counted as it is taken.
 *
 * A worker holds a job by its claim ({@link ExportClaim}): a job whose worker went quiet is taken again under a new
 * claim, and from then on the old worker's heartbeat, finish and failure count for nothing and say so (false). The
 * worker writes its object under a key of its own claim, checks its claim at every heartbeat, and on false stops and
 * deletes what it wrote, so two workers never leave two evidence files, one of them outside any expiry or revoke.
 *
 * **Parts.** A ZIP is written without ZIP64, so one file holds at most 2 GiB and 65,535 entries; a contest's photos
 * take several. The job asked for is part 1; when its worker finishes with more than one, each further part is kept as
 * a job of its own beside it ({@link partJobId}: `<job>.p<n>`), ready at the same moment, with its own file, key,
 * size, hash and three downloads. A part is never queued or taken by a worker: only the first is. Deleting or revoking
 * an export takes every part ({@link ExportJobStore.revokeExport}), and a part is downloaded only while the first is
 * ready.
 *
 * **Gone.** A revoked or expired export's wrapped key is dropped (its files can no longer be opened, wherever a copy
 * lingers) and its objects are queued in media_trash (0066) in the same transaction: the service deletes them at once
 * and takes them off, and what it could not delete the retention sweep does.
 *
 * Staff only (row-level security, 0095). Lane C5b.
 */

export type ExportKind = "everything" | "code" | "media" | "data" | "candidate";
export type ExportState = "queued" | "running" | "ready" | "failed" | "expired" | "revoked";

export const EXPORT_KINDS: readonly ExportKind[] = ["everything", "code", "media", "data", "candidate"];

/** The id of an export's part `part` (1-based): part 1 is the job asked for. */
export const partJobId = (jobId: string, part: number): string => (part === 1 ? jobId : `${jobId}.p${part}`);

/** The job an export's part belongs to: the id asked for, from any of its parts' ids. */
export const exportIdOf = (jobId: string): string => jobId.replace(/\.p[0-9]+$/, "");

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

/** A worker's hold on a job: which job, and the claim it was taken under (contest_export_jobs.claim). */
export interface ExportClaim {
  readonly orgId: OrgId;
  readonly id: string;
  readonly claim: number;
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
  /** How many times a worker took it; the latest is its worker's. */
  readonly claim: number;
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

/** One file a worker wrote: its object, its size and hash as downloaded, and the key it is sealed under, wrapped. */
export interface ExportPartResult {
  /** 1-based; part 1 is the job itself. */
  readonly part: number;
  readonly objectKey: string;
  readonly bytes: number;
  readonly sha256: string;
  readonly wrappedKey: string;
}

/** What a finished job wrote: the object, its size and hash, the export's wrapped key, and until when it may be fetched. */
export interface ExportResult {
  readonly objectKey: string;
  readonly bytes: number;
  readonly sha256: string;
  readonly wrappedKey: string;
  readonly parts: number;
  readonly expiresAt: Date;
  /** Parts 2 to `parts`, each kept as a job of its own ({@link partJobId}); absent or empty for one part. */
  readonly more?: readonly ExportPartResult[];
}

/** A contest, as an export names it. */
export interface ExportContest {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly title: string;
  readonly state: string;
}

/** One candidate of a contest, as an export plans its parts: the name they chose, and how many photos, of what size. */
export interface ExportCandidateRow {
  readonly attemptId: string;
  readonly displayName: string;
  readonly photos: number;
  /** proctor_media.bytes summed; a photo kept before 0093 counts as {@link PHOTO_GUESS_BYTES}. */
  readonly photoBytes: number;
}

/** One photo of an attempt, in the order an export writes them. */
export interface ExportPhotoRow {
  readonly id: string;
  readonly kind: string;
  readonly takenAt: string;
  readonly bytes: number | null;
  readonly sha256: string;
}

/** What a photo with no size recorded (before 0093) is taken to weigh when a part is planned. */
export const PHOTO_GUESS_BYTES = 150_000;

/**
 * A phone's photos (kinds phone and room) are evidence only once the candidate said, on the laptop, that the phone is
 * theirs (§6.6, lane C7): those of a link never confirmed are not exported.
 */
const PAIRED_PHONE = (m: string) =>
  `(${m}.kind NOT IN ('phone', 'room') OR EXISTS (SELECT 1 FROM contest_eye_links e WHERE e.org_id = ${m}.org_id AND e.id = ${m}.eye_link_id AND e.confirmed_at IS NOT NULL))`;

/** The kinds of photo an export carries; `id` only when asked for apart, with a reason. */
const PHOTO_KINDS = ["selfie", "snapshot", "screen", "phone", "room"];

interface Row {
  id: string;
  contest_id: string;
  kind: ExportKind;
  attempt_id: string | null;
  include_id_photos: boolean;
  id_photos_reason: string | null;
  part: number;
  parts: number | null;
  state: ExportState;
  requested_by: string;
  requested_at: string | Date;
  started_at: string | Date | null;
  heartbeat_at: string | Date | null;
  claim: number;
  finished_at: string | Date | null;
  progress: number;
  object_key: string | null;
  bytes: number | string | bigint | null;
  sha256: string | null;
  wrapped_key: string | null;
  expires_at: string | Date | null;
  downloads: number;
  max_downloads: number;
  error: string | null;
}

const COLUMNS = `id, contest_id, kind, attempt_id, include_id_photos, id_photos_reason, part, parts, state, requested_by, requested_at,
  started_at, heartbeat_at, claim, finished_at, progress, object_key, bytes, sha256, wrapped_key, expires_at, downloads, max_downloads, error`;

const iso = (value: string | Date) => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null) => (value === null ? null : iso(value));

const toRecord = (row: Row): ExportJobRecord => ({
  id: row.id,
  contestId: row.contest_id,
  kind: row.kind,
  attemptId: row.attempt_id,
  includeIdPhotos: row.include_id_photos,
  idPhotosReason: row.id_photos_reason,
  part: Number(row.part),
  parts: row.parts === null ? null : Number(row.parts),
  state: row.state,
  requestedBy: row.requested_by,
  requestedAt: iso(row.requested_at),
  startedAt: isoOrNull(row.started_at),
  heartbeatAt: isoOrNull(row.heartbeat_at),
  claim: Number(row.claim),
  finishedAt: isoOrNull(row.finished_at),
  progress: Number(row.progress),
  objectKey: row.object_key,
  bytes: row.bytes === null ? null : Number(row.bytes),
  sha256: row.sha256 === null ? null : row.sha256.trim(),
  wrappedKey: row.wrapped_key,
  expiresAt: isoOrNull(row.expires_at),
  downloads: Number(row.downloads),
  maxDownloads: Number(row.max_downloads),
  error: row.error,
});

/** An error a person reads, cut to what the column holds (500). */
const errorText = (error: string) => (error.length <= 500 ? error : `${error.slice(0, 497)}...`);

const HEX64 = /^[0-9a-f]{64}$/;

function checkPart(part: { readonly objectKey: string; readonly bytes: number; readonly sha256: string; readonly wrappedKey: string }): void {
  if (!HEX64.test(part.sha256)) throw new Error("An export's hash is 64 small hex characters");
  if (!Number.isSafeInteger(part.bytes) || part.bytes < 0) throw new Error("An export's size is a whole number of bytes");
  if (part.objectKey === "" || part.wrappedKey === "") throw new Error("An export's object and key are named");
}

/** A revoked or expired export's objects, queued for deletion in the same transaction (0066's media_trash). */
async function trashObjects(tx: SqlExecutor, orgId: string, rows: readonly Row[]): Promise<void> {
  const keys = rows.flatMap((row) => (row.object_key === null ? [] : [row.object_key]));
  if (keys.length === 0) return;
  await tx.query(`INSERT INTO media_trash (org_id, object_key) SELECT $1, k FROM unnest($2::text[]) AS k ON CONFLICT DO NOTHING`, [orgId, keys]);
}

export class ExportJobStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async queue(scope: Scope, draft: ExportJobDraft): Promise<ExportJobRecord> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `INSERT INTO contest_export_jobs (org_id, id, contest_id, kind, attempt_id, include_id_photos, id_photos_reason, requested_by, requested_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNS}`,
        [
          scope.orgId,
          draft.id,
          draft.contestId,
          draft.kind,
          draft.attemptId,
          draft.includeIdPhotos,
          draft.includeIdPhotos ? draft.idPhotosReason : null,
          draft.requestedBy,
          draft.at.toISOString(),
        ],
      );
      return toRecord(rows[0]!);
    });
  }

  /** Jobs of the organisation queued or running: at most 3 wait at once (§5.3). */
  async waiting(scope: Scope): Promise<number> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ n: number | string }>(
        `SELECT count(*) AS n FROM contest_export_jobs WHERE org_id = $1 AND state IN ('queued', 'running')`,
        [scope.orgId],
      );
      return Number(rows[0]?.n ?? 0);
    });
  }

  /**
   * The next job of any organisation for a worker (contest_export_next), or one whose worker went quiet `staleMs` ago,
   * under a new claim.
   */
  async next(now: Date, staleMs: number): Promise<ExportClaim | null> {
    const rows = await this.#sql.query<{ org_id: string; id: string; claim: number }>(`SELECT org_id, id, claim FROM contest_export_next($1, $2)`, [
      now.toISOString(),
      new Date(now.getTime() - Math.max(0, staleMs)).toISOString(),
    ]);
    const row = rows[0];
    return row === undefined ? null : { orgId: row.org_id as OrgId, id: row.id, claim: Number(row.claim) };
  }

  /**
   * The worker is still on it (`WHERE state = 'running' AND claim = $claim`); false when it is no longer this
   * worker's: revoked meanwhile, or taken again by another after this one went quiet. On false the worker stops and
   * deletes its own object.
   */
  async heartbeat(scope: Scope, claim: ExportClaim, progress: number, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `UPDATE contest_export_jobs SET heartbeat_at = $4, progress = $5
          WHERE org_id = $1 AND id = $2 AND claim = $3 AND state = 'running' RETURNING id`,
        [scope.orgId, claim.id, claim.claim, at.toISOString(), Math.max(0, Math.min(99, Math.floor(progress)))],
      );
      return rows.length > 0;
    });
  }

  /**
   * Ready, with what the worker wrote, only under the worker's claim; false: not its job any more (delete the object).
   * Parts 2 and on ({@link ExportResult.more}) are kept as jobs of their own in the same transaction.
   */
  async finish(scope: Scope, claim: ExportClaim, result: ExportResult, at: Date): Promise<boolean> {
    const more = result.more ?? [];
    checkPart(result);
    for (const part of more) checkPart(part);
    if (result.parts !== 1 + more.length || !more.every((part, i) => part.part === i + 2)) {
      throw new Error("An export's parts are numbered 1 to parts, each written once");
    }
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs
            SET state = 'ready', part = 1, parts = $4, object_key = $5, bytes = $6, sha256 = $7, wrapped_key = $8, expires_at = $9,
                finished_at = $10, heartbeat_at = $10, progress = 100, error = NULL
          WHERE org_id = $1 AND id = $2 AND claim = $3 AND state = 'running' RETURNING ${COLUMNS}`,
        [scope.orgId, claim.id, claim.claim, result.parts, result.objectKey, result.bytes, result.sha256, result.wrappedKey, result.expiresAt.toISOString(), at.toISOString()],
      );
      const job = rows[0];
      if (job === undefined) return false;
      for (const part of more) {
        await tx.query(
          `INSERT INTO contest_export_jobs (org_id, id, contest_id, kind, attempt_id, include_id_photos, id_photos_reason, part, parts, state,
                                            requested_by, requested_at, started_at, heartbeat_at, claim, finished_at, progress,
                                            object_key, bytes, sha256, wrapped_key, expires_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'ready', $10, $11, $12, $13, $14, $13, 100, $15, $16, $17, $18, $19)`,
          [
            scope.orgId,
            partJobId(job.id, part.part),
            job.contest_id,
            job.kind,
            job.attempt_id,
            job.include_id_photos,
            job.id_photos_reason,
            part.part,
            result.parts,
            job.requested_by,
            iso(job.requested_at),
            isoOrNull(job.started_at),
            at.toISOString(),
            claim.claim,
            part.objectKey,
            part.bytes,
            part.sha256,
            part.wrappedKey,
            result.expiresAt.toISOString(),
          ],
        );
      }
      return true;
    });
  }

  /** Failed, only under the worker's claim. */
  async fail(scope: Scope, claim: ExportClaim, error: string, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(
        `UPDATE contest_export_jobs SET state = 'failed', error = $4, finished_at = $5, heartbeat_at = $5
          WHERE org_id = $1 AND id = $2 AND claim = $3 AND state = 'running' RETURNING id`,
        [scope.orgId, claim.id, claim.claim, errorText(error), at.toISOString()],
      );
      return rows.length > 0;
    });
  }

  /** A contest's exports, newest first, each export's parts in order. */
  async list(scope: Scope, contestId: string): Promise<readonly ExportJobRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `SELECT ${COLUMNS} FROM contest_export_jobs WHERE org_id = $1 AND contest_id = $2
          ORDER BY requested_at DESC, regexp_replace(id, '\\.p[0-9]+$', ''), part LIMIT 500`,
        [scope.orgId, contestId],
      );
      return rows.map(toRecord);
    });
  }

  async get(scope: Scope, id: string): Promise<ExportJobRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(`SELECT ${COLUMNS} FROM contest_export_jobs WHERE org_id = $1 AND id = $2`, [scope.orgId, id]);
      return rows[0] === undefined ? null : toRecord(rows[0]);
    });
  }

  /**
   * Take one download of a ready, unexpired job (downloads < max_downloads, then + 1); null when there is none left.
   * A part (2 and on) is downloadable only while its export's first part is ready too: a revoke that met the worker's
   * finish half-way may have left a part ready behind a revoked first one ({@link expire} then revokes it).
   */
  async takeDownload(scope: Scope, id: string, now: Date): Promise<ExportJobRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs j SET downloads = j.downloads + 1
          WHERE j.org_id = $1 AND j.id = $2 AND j.state = 'ready' AND j.expires_at > $3 AND j.downloads < j.max_downloads
            AND ($4 = $2 OR EXISTS (SELECT 1 FROM contest_export_jobs f WHERE f.org_id = $1 AND f.id = $4 AND f.state = 'ready'))
          RETURNING ${COLUMNS}`,
        [scope.orgId, id, now.toISOString(), exportIdOf(id)],
      );
      return rows[0] === undefined ? null : toRecord(rows[0]);
    });
  }

  /**
   * Ready jobs past their time expired, and any part left ready behind an export whose first part is not (a revoke that
   * met its finish half-way) revoked; returned. Their keys are dropped (the files can no longer be opened, wherever a
   * copy of them lingers) and their objects queued in media_trash, which the retention sweep empties even when the
   * deletion tried at once fails.
   */
  async expire(scope: Scope, now: Date): Promise<readonly ExportJobRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs j
            SET state = CASE WHEN j.expires_at <= $2 THEN 'expired' ELSE 'revoked' END, wrapped_key = NULL, finished_at = coalesce(j.finished_at, $2)
          WHERE j.org_id = $1 AND j.state = 'ready'
            AND (j.expires_at <= $2 OR (j.part > 1 AND NOT EXISTS (
                  SELECT 1 FROM contest_export_jobs f WHERE f.org_id = j.org_id AND f.id = regexp_replace(j.id, '\\.p[0-9]+$', '') AND f.state = 'ready')))
          RETURNING ${COLUMNS}`,
        [scope.orgId, now.toISOString()],
      );
      await trashObjects(tx, scope.orgId, rows);
      return rows.map(toRecord);
    });
  }

  /** One job revoked, whatever it was doing but expired or revoked already; null when there was none to revoke. */
  async revoke(scope: Scope, id: string, at: Date): Promise<ExportJobRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs SET state = 'revoked', wrapped_key = NULL, finished_at = coalesce(finished_at, $3)
          WHERE org_id = $1 AND id = $2 AND state IN ('queued', 'running', 'ready', 'failed') RETURNING ${COLUMNS}`,
        [scope.orgId, id, at.toISOString()],
      );
      await trashObjects(tx, scope.orgId, rows);
      return rows[0] === undefined ? null : toRecord(rows[0]);
    });
  }

  /**
   * An export revoked with every part of it ({@link partJobId}), from the id of any of them; returned so their objects
   * can be deleted at once (they are queued in media_trash as well, and their keys dropped). A running job's worker
   * learns at its next heartbeat and deletes what it wrote.
   *
   * The first part is locked before the parts are revoked, in a statement of its own: a worker finishing meanwhile
   * (its first part made ready and the rest added, in one transaction) is waited for, and the revoke's next statement
   * then sees every part it added.
   */
  async revokeExport(scope: Scope, id: string, at: Date): Promise<readonly ExportJobRecord[]> {
    const base = exportIdOf(id);
    return withScope(this.#sql, scope, async (tx) => {
      await tx.query(`SELECT id FROM contest_export_jobs WHERE org_id = $1 AND id = $2 FOR UPDATE`, [scope.orgId, base]);
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs SET state = 'revoked', wrapped_key = NULL, finished_at = coalesce(finished_at, $3)
          WHERE org_id = $1 AND (id = $2 OR (left(id, length($2) + 2) = $2 || '.p' AND substr(id, length($2) + 3) ~ '^[0-9]+$'))
            AND state IN ('queued', 'running', 'ready', 'failed') RETURNING ${COLUMNS}`,
        [scope.orgId, base, at.toISOString()],
      );
      await trashObjects(tx, scope.orgId, rows);
      return rows.map(toRecord);
    });
  }

  /**
   * Every export of a contest not yet gone revoked (an attempt of it erased), with its keys dropped and its objects
   * queued in media_trash; returned so their objects can be deleted at once. First parts are locked first, as in
   * {@link revokeExport}, so a worker finishing meanwhile leaves no part ready.
   */
  async revokeForContest(scope: Scope, contestId: string, at: Date): Promise<readonly ExportJobRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      await tx.query(
        `SELECT id FROM contest_export_jobs WHERE org_id = $1 AND contest_id = $2 AND part = 1 AND state IN ('queued', 'running', 'ready') ORDER BY id FOR UPDATE`,
        [scope.orgId, contestId],
      );
      const rows = await tx.query<Row>(
        `UPDATE contest_export_jobs SET state = 'revoked', wrapped_key = NULL, finished_at = coalesce(finished_at, $3)
          WHERE org_id = $1 AND contest_id = $2 AND state IN ('queued', 'running', 'ready') RETURNING ${COLUMNS}`,
        [scope.orgId, contestId, at.toISOString()],
      );
      await trashObjects(tx, scope.orgId, rows);
      return rows.map(toRecord);
    });
  }

  /**
   * Objects to delete later (media_trash, emptied by the retention sweep): what a worker wrote and could not delete
   * itself (a storage error), under keys no job row names.
   */
  async trash(scope: Scope, objectKeys: readonly string[]): Promise<void> {
    if (objectKeys.length === 0) return;
    await withScope(this.#sql, scope, (tx) =>
      tx.query(`INSERT INTO media_trash (org_id, object_key) SELECT $1, k FROM unnest($2::text[]) AS k ON CONFLICT DO NOTHING`, [scope.orgId, [...objectKeys]]),
    );
  }

  /** Objects deleted at once: off media_trash, so the sweep does not ask for them again. */
  async untrash(scope: Scope, objectKeys: readonly string[]): Promise<void> {
    if (objectKeys.length === 0) return;
    await withScope(this.#sql, scope, (tx) =>
      tx.query(`DELETE FROM media_trash WHERE org_id = $1 AND object_key = ANY($2::text[])`, [scope.orgId, [...objectKeys]]),
    );
  }

  // --- what a worker reads to write an export ---------------------------------------------------------------------

  /** The contest an export is of, or null. */
  async contest(scope: Scope, contestId: string): Promise<ExportContest | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; exam_id: string; slug: string; title: string; state: string }>(
        `SELECT id, exam_id, slug, title, state FROM exam_contests WHERE org_id = $1 AND id = $2`,
        [scope.orgId, contestId],
      );
      const row = rows[0];
      return row === undefined ? null : { id: row.id, examId: row.exam_id, slug: row.slug, title: row.title, state: row.state };
    });
  }

  /**
   * The contest's candidates (registrations with an attempt), by attempt id, with how many photos each has and their
   * size: what an export plans its parts by. `attemptId`: that one only. ID photos counted only when asked for.
   */
  async candidates(
    scope: Scope,
    contestId: string,
    options: { readonly attemptId?: string | null; readonly includeIdPhotos?: boolean } = {},
  ): Promise<readonly ExportCandidateRow[]> {
    const kinds = options.includeIdPhotos === true ? [...PHOTO_KINDS, "id"] : PHOTO_KINDS;
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string; display_name: string; photos: number | string | null; photo_bytes: number | string | null }>(
        `SELECT r.attempt_id, r.display_name, p.photos, p.photo_bytes
           FROM contest_registrations r
           LEFT JOIN LATERAL (
             SELECT count(*) AS photos, sum(coalesce(m.bytes, $5)) AS photo_bytes FROM proctor_media m
              WHERE m.org_id = r.org_id AND m.attempt_id = r.attempt_id AND m.kind = ANY($4) AND ${PAIRED_PHONE("m")}
           ) p ON true
          WHERE r.org_id = $1 AND r.contest_id = $2 AND r.attempt_id IS NOT NULL AND ($3::text IS NULL OR r.attempt_id = $3)
          ORDER BY r.attempt_id`,
        [scope.orgId, contestId, options.attemptId ?? null, kinds, PHOTO_GUESS_BYTES],
      );
      return rows.map((r) => ({ attemptId: r.attempt_id, displayName: r.display_name, photos: Number(r.photos ?? 0), photoBytes: Number(r.photo_bytes ?? 0) }));
    });
  }

  /**
   * An attempt's photos an export carries, without the images: by kind, then as taken. ID photos only when asked for.
   * The images are opened one by one through ProctorStore.open.
   */
  async photos(scope: Scope, attemptId: string, options: { readonly includeIdPhotos?: boolean } = {}): Promise<readonly ExportPhotoRow[]> {
    const kinds = options.includeIdPhotos === true ? [...PHOTO_KINDS, "id"] : PHOTO_KINDS;
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; kind: string; taken_at: string | Date; bytes: number | null; sha256: string }>(
        `SELECT m.id, m.kind, m.taken_at, m.bytes, m.sha256 FROM proctor_media m
          WHERE m.org_id = $1 AND m.attempt_id = $2 AND m.kind = ANY($3) AND ${PAIRED_PHONE("m")} ORDER BY m.kind, m.taken_at, m.id`,
        [scope.orgId, attemptId, kinds],
      );
      return rows.map((r) => ({ id: r.id, kind: r.kind, takenAt: iso(r.taken_at), bytes: r.bytes === null ? null : Number(r.bytes), sha256: r.sha256.trim() }));
    });
  }
}
