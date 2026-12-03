import type { OrgId } from "@parikshaa/core";
import { moveTimeout, storedFloor } from "./inline-tests.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";

/**
 * Bulk content uploads (migration 0075; docs/content/CONTENT-FORMAT.md, tracker
 * plan row 141 part B).
 *
 * An upload is a bundle file and a report for each of its items. An item that
 * passes the gates is kept as a draft in `content_items`, by its namespace and
 * slug, with its version and the hash of its content; publishing writes it to
 * the practice site and marks that version published. Everything here runs as
 * the organisation's staff: no learner has a policy on these tables.
 *
 * The version rule (CONTENT-FORMAT §2a, as the owner decided it on 17 Nov
 * 2026): a new slug is a new draft; a higher version replaces the draft; the
 * same version with the same hash is skipped; the same version with another
 * hash replaces the draft if that version was never published, and is refused
 * once it was ("raise the version"); a lower version is refused.
 */

export type ContentNamespace = "problem" | "lesson";
export type ContentType = "dsa-problem" | "sql-problem" | "mcq" | "lesson" | "project" | "system-design";
export const CONTENT_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "mcq", "lesson", "project", "system-design"];
export const namespaceOf = (type: ContentType): ContentNamespace => (type === "lesson" ? "lesson" : "problem");

export type UploadItemStatus = "pending" | "checking" | "passed" | "failed" | "skipped";

/** Where an upload came from (migration 0088): the console, or the repository's content import. */
export type UploadSource = "console" | "repo";
/**
 * Which runner gates an upload's items get: every one, or only what
 * publishing needs (tests and expected outputs), for repository content its
 * lane has validated already. `produce` only with `source: repo`.
 */
export type GateMode = "full" | "produce";

/** One thing wrong with an item or a bundle: which gate found it, and what it is, in plain words. */
export interface GateProblem {
  readonly gate: string;
  readonly message: string;
}

export interface ContentAuthor {
  readonly id: string;
  readonly name: string;
}

export interface UploadItemDraft {
  readonly namespace: ContentNamespace;
  /** As the item gave it; "(no slug)" when it gave none. */
  readonly slug: string;
  /** As the item's `schema` named it; "(unknown)" when it named none. */
  readonly type: string;
  readonly version: number;
  /** Empty when the item could not be read. */
  readonly hash: string;
  readonly title: string;
  /** The item, for the runner's gates; null when it is not going to the runner. */
  readonly item: unknown;
  /** pending: goes to the runner. failed or skipped: its report is already final. */
  readonly status: "pending" | "failed" | "skipped";
  readonly problems: readonly GateProblem[];
  readonly warnings: readonly string[];
}

export interface UploadDraft {
  readonly bundleId: string;
  readonly bundleVersion: number;
  readonly title: string;
  readonly fileName: string;
  readonly bytes: number;
  readonly manifest: unknown;
  readonly problems: readonly GateProblem[];
  readonly createdBy: ContentAuthor;
  readonly items: readonly UploadItemDraft[];
  /** Default console. */
  readonly source?: UploadSource;
  /** Default full; produce is refused (by the database too) unless the source is repo. */
  readonly gates?: GateMode;
}

/**
 * What a console upload is held to as it is recorded (F4-A15): at most
 * `waiting` of the organisation's items waiting for the runner once the
 * upload's are added, and at most `uploadsPerHour` console uploads since
 * `since`. Checked in the transaction that records the upload, under a lock
 * per organisation, so uploads sent at once cannot pass the caps together.
 */
export interface IntakeCaps {
  readonly waiting: number;
  readonly uploadsPerHour: number;
  readonly since: Date;
}

/** An upload the intake caps refused as it was recorded (IntakeCaps): nothing of it is kept. */
export class IntakeFull extends Error {
  constructor(
    readonly reason: "waiting" | "uploads",
    /** The organisation's items waiting, and its console uploads since `since`, as the upload came. */
    readonly waiting: number,
    readonly uploads: number,
  ) {
    super(reason === "waiting" ? `${waiting} items are waiting already` : `${uploads} console uploads in the last hour`);
    this.name = "IntakeFull";
  }
}

export interface UploadCounts {
  readonly total: number;
  readonly pending: number;
  readonly checking: number;
  readonly passed: number;
  readonly failed: number;
  readonly skipped: number;
}

export interface UploadSummary {
  readonly id: string;
  readonly bundleId: string;
  readonly bundleVersion: number;
  readonly title: string;
  readonly fileName: string;
  readonly bytes: number;
  readonly state: "checking" | "done";
  readonly source: UploadSource;
  readonly gates: GateMode;
  readonly createdBy: ContentAuthor;
  readonly createdAt: string;
  readonly finishedAt: string | null;
  readonly counts: UploadCounts;
  /** Items of this upload whose version is published now. */
  readonly published: number;
}

export interface UploadItemReport {
  readonly position: number;
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: string;
  readonly version: number;
  readonly hash: string;
  readonly title: string;
  readonly status: UploadItemStatus;
  readonly problems: readonly GateProblem[];
  readonly warnings: readonly string[];
  readonly checkedAt: string | null;
  /**
   * The slug's draft or published item as it stands now, if it has one: which
   * version is current and which is live. Null when nothing is kept under it.
   */
  readonly current: {
    readonly version: number;
    readonly hash: string;
    readonly state: "draft" | "published";
    readonly publishedVersion: number | null;
    /** The live version's hash: which content of that version Learn shows. */
    readonly publishedHash: string | null;
    readonly uploadId: string;
  } | null;
}

export interface UploadDetail extends UploadSummary {
  readonly manifest: unknown;
  readonly problems: readonly GateProblem[];
  readonly items: readonly UploadItemReport[];
}

/** An item taken off the queue for the runner's gates. `claimedAt` proves the claim when its report comes back. */
export interface ClaimedItem {
  readonly uploadId: string;
  readonly position: number;
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: string;
  readonly version: number;
  readonly hash: string;
  readonly item: unknown;
  readonly claimedAt: string;
  /** The upload's gate mode: what the worker runs. */
  readonly gates: GateMode;
  /** How many looks the runner did not take this item at (migration 0089; `deferItem`). */
  readonly deferrals: number;
}

export interface ContentItem {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: ContentType;
  readonly title: string;
  readonly version: number;
  readonly hash: string;
  readonly item: unknown;
  readonly built: unknown;
  readonly uploadId: string;
  readonly warnings: readonly string[];
  readonly state: "draft" | "published";
  readonly publishedVersion: number | null;
  readonly publishedHash: string | null;
  readonly publishedAt: string | null;
  readonly publishedBy: ContentAuthor | null;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  /** A lesson's quiz and hands-on problems: slug to problem id. */
  readonly children: Readonly<Record<string, string>>;
  readonly updatedAt: string;
}

/** A published item's place in the tracks, and what it was written to the site as. */
export interface PlacedItem {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  /** A lesson's quiz and hands-on problems: slug (`<lesson>-<id>` for a hands-on task) to problem id. */
  readonly children: Readonly<Record<string, string>>;
  readonly placement: readonly { readonly track: string; readonly module: string; readonly position: number }[];
  /** A lesson's hands-on task ids, in order. */
  readonly handsOn: readonly string[];
}

/** A slug's published version as the language rules see it (`ContentStore.publishedTexts`). */
export interface LiveText {
  readonly version: number;
  /** Its languages, base first; null when the published version's item is no longer kept (a newer draft sits on it). */
  readonly languages: readonly string[] | null;
  /** The newer draft kept over it, if any: its version and languages, base first (what stands in for `languages` until P09). */
  readonly draft?: { readonly version: number; readonly languages: readonly string[] };
  /** Its base text as Learn shows it: the live row's title, then its stem or lesson body. */
  readonly text: string;
}

/** One translation of a published item, as the duplicate check reads it (`ContentStore.translatedTexts`). */
export interface TranslatedText {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly lang: string;
  /** The translation's title, then its statement, stem or sections' bodies. */
  readonly text: string;
}

/** The draft an item that passed its gates becomes. */
export interface ContentDraft {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: ContentType;
  readonly title: string;
  readonly version: number;
  readonly hash: string;
  readonly item: unknown;
  readonly built: unknown;
  readonly uploadId: string;
  readonly warnings: readonly string[];
}

/** What the version rule makes of an incoming item, against what is kept under its slug. */
export type VersionDecision =
  | { readonly action: "create" }
  | { readonly action: "replace" }
  | { readonly action: "skip" }
  | { readonly action: "refuse"; readonly reason: string };

export function versionDecision(
  current: { readonly version: number; readonly hash: string; readonly publishedVersion: number | null } | null,
  incoming: { readonly version: number; readonly hash: string },
): VersionDecision {
  if (current === null) return { action: "create" };
  if (incoming.version > current.version) return { action: "replace" };
  if (incoming.version < current.version) return { action: "refuse", reason: `Version ${incoming.version} is older than the version ${current.version} kept already. Upload version ${current.version + 1} or higher.` };
  if (incoming.hash === current.hash) return { action: "skip" };
  if (current.publishedVersion === current.version) {
    return { action: "refuse", reason: `Version ${incoming.version} is published, and this content differs from it. Raise the version to ${current.version + 1} to change it.` };
  }
  return { action: "replace" };
}

/** What finishing an item did: kept its draft, or refused it (the version rule, a moment later), or found its claim gone. */
export type FinishOutcome = "passed" | "failed" | "skipped" | "lost";

const iso = (value: string | Date) => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null) => (value === null ? null : iso(value));
const json = (value: unknown) => JSON.stringify(value ?? null);

const staff = (orgId: OrgId): TransactionSettings => ({ "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
/** As staff, for moving tests to storage: with the move's own statement timeout (inline-tests.ts). */
const move = (orgId: OrgId): TransactionSettings => ({ ...staff(orgId), ...moveTimeout });

/** The organisation's items waiting for the runner or on it, and its console uploads since `since` (ContentStore.intake). */
async function intakeCounts(tx: SqlExecutor, orgId: OrgId, since: Date): Promise<{ readonly waiting: number; readonly uploads: number }> {
  const rows = await tx.query<{ waiting: number | string; uploads: number | string }>(
    `SELECT (SELECT count(*) FROM content_upload_items WHERE org_id = $1 AND status IN ('pending', 'checking')) AS waiting,
            (SELECT count(*) FROM content_uploads WHERE org_id = $1 AND source = 'console' AND created_at >= $2) AS uploads`,
    [orgId, since],
  );
  return { waiting: Number(rows[0]?.waiting ?? 0), uploads: Number(rows[0]?.uploads ?? 0) };
}

interface UploadRow {
  id: string;
  bundle_id: string;
  bundle_version: number;
  title: string;
  file_name: string;
  bytes: number;
  state: "checking" | "done";
  source: UploadSource;
  gates: GateMode;
  created_by_id: string;
  created_by_name: string;
  created_at: string | Date;
  finished_at: string | Date | null;
  total: number | string;
  pending: number | string;
  checking: number | string;
  passed: number | string;
  failed: number | string;
  skipped: number | string;
  published: number | string;
  manifest?: unknown;
  problems?: GateProblem[];
}

const UPLOAD_SELECT = `
  SELECT u.id, u.bundle_id, u.bundle_version, u.title, u.file_name, u.bytes, u.state, u.source, u.gates, u.created_by_id, u.created_by_name, u.created_at, u.finished_at,
         count(i.position) AS total,
         count(i.position) FILTER (WHERE i.status = 'pending') AS pending,
         count(i.position) FILTER (WHERE i.status = 'checking') AS checking,
         count(i.position) FILTER (WHERE i.status = 'passed') AS passed,
         count(i.position) FILTER (WHERE i.status = 'failed') AS failed,
         count(i.position) FILTER (WHERE i.status = 'skipped') AS skipped,
         count(c.slug) FILTER (WHERE c.published_version = i.version AND c.published_hash = i.hash) AS published`;
const UPLOAD_FROM = `
    FROM content_uploads u
    LEFT JOIN content_upload_items i ON i.org_id = u.org_id AND i.upload_id = u.id
    LEFT JOIN content_items c ON c.org_id = i.org_id AND c.namespace = i.namespace AND c.slug = i.slug`;

const toSummary = (r: UploadRow): UploadSummary => ({
  id: r.id,
  bundleId: r.bundle_id,
  bundleVersion: Number(r.bundle_version),
  title: r.title,
  fileName: r.file_name,
  bytes: Number(r.bytes),
  state: r.state,
  source: r.source,
  gates: r.gates,
  createdBy: { id: r.created_by_id, name: r.created_by_name },
  createdAt: iso(r.created_at),
  finishedAt: isoOrNull(r.finished_at),
  counts: {
    total: Number(r.total),
    pending: Number(r.pending),
    checking: Number(r.checking),
    passed: Number(r.passed),
    failed: Number(r.failed),
    skipped: Number(r.skipped),
  },
  published: Number(r.published),
});

interface ItemRow {
  namespace: ContentNamespace;
  slug: string;
  type: ContentType;
  title: string;
  version: number;
  hash: string;
  item: unknown;
  built: unknown;
  upload_id: string;
  warnings: string[];
  state: "draft" | "published";
  published_version: number | null;
  published_hash: string | null;
  published_at: string | Date | null;
  published_by_id: string | null;
  published_by_name: string | null;
  problem_id: string | null;
  lesson_id: string | null;
  children: Record<string, string>;
  updated_at: string | Date;
}
/**
 * `item` is the item as uploaded, but for a lesson's hands-on tasks whose
 * tests are over 64 KiB: those keep their reference in storage in place of
 * the tests (plan 142o; content-publish.ts storeHandsOn), and their tests'
 * `group`, `milestone` and `note` are not kept anywhere (only what the judge
 * reads is). `hash` is always the uploaded item's, never worked out again from
 * `item`: a row so slimmed no longer holds all its hash names.
 */
const ITEM_COLUMNS = `namespace, slug, type, title, version, hash, item, built, upload_id, warnings, state, published_version, published_hash, published_at,
  published_by_id, published_by_name, problem_id, lesson_id, children, updated_at`;
const toItem = (r: ItemRow): ContentItem => ({
  namespace: r.namespace,
  slug: r.slug,
  type: r.type,
  title: r.title,
  version: Number(r.version),
  hash: r.hash,
  item: r.item,
  built: r.built,
  uploadId: r.upload_id,
  warnings: r.warnings,
  state: r.state,
  publishedVersion: r.published_version === null ? null : Number(r.published_version),
  publishedHash: r.published_hash,
  publishedAt: isoOrNull(r.published_at),
  publishedBy: r.published_by_id === null ? null : { id: r.published_by_id, name: r.published_by_name ?? "" },
  problemId: r.problem_id,
  lessonId: r.lesson_id,
  children: r.children,
  updatedAt: iso(r.updated_at),
});

/**
 * An item a worker may take now ($2, the time; $3, `staleMs` before it): one
 * pending and not put off past now (`deferItem`), or one whose checker went
 * quiet (claimed before $3).
 */
const TAKEABLE = `((status = 'pending' AND (not_before IS NULL OR not_before <= $2)) OR (status = 'checking' AND claimed_at < $3))`;

export class ContentStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  // --- uploads --------------------------------------------------------------------------------

  /**
   * Record an upload and its items. Done at once when no item waits for the
   * runner. With `caps` (a console upload), refused with IntakeFull past
   * them, counted in the same transaction under a lock per organisation.
   */
  async createUpload(orgId: OrgId, draft: UploadDraft, at: Date = new Date(), caps?: IntakeCaps): Promise<string> {
    const id = this.#newId();
    const pending = draft.items.filter((i) => i.status === "pending").length;
    const waiting = pending > 0;
    const source = draft.source ?? "console";
    const gates = draft.gates ?? "full";
    if (gates === "produce" && source !== "repo") throw new Error("produce-only gates are for the repository's content import only");
    await this.#sql.transaction(async (tx) => {
      if (caps !== undefined) {
        // One organisation's uploads are recorded one at a time here, so each counts the ones before it.
        await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`content-intake:${orgId}`]);
        const now = await intakeCounts(tx, orgId, caps.since);
        if (now.uploads >= caps.uploadsPerHour) throw new IntakeFull("uploads", now.waiting, now.uploads);
        if (pending > 0 && now.waiting + pending > caps.waiting) throw new IntakeFull("waiting", now.waiting, now.uploads);
      }
      await tx.query(
        `INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, manifest, problems, state, created_by_id, created_by_name, created_at, finished_at, source, gates)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
        [
          orgId,
          id,
          draft.bundleId,
          draft.bundleVersion,
          draft.title,
          draft.fileName,
          draft.bytes,
          json(draft.manifest),
          json(draft.problems),
          waiting ? "checking" : "done",
          draft.createdBy.id,
          draft.createdBy.name,
          at,
          waiting ? null : at,
          source,
          gates,
        ],
      );
      for (const [position, item] of draft.items.entries()) {
        const final = item.status !== "pending";
        await tx.query(
          `INSERT INTO content_upload_items (org_id, upload_id, position, namespace, slug, type, version, hash, title, item, status, problems, warnings, checked_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
          [
            orgId,
            id,
            position,
            item.namespace,
            item.slug,
            item.type,
            item.version,
            item.hash,
            item.title,
            final ? null : json(item.item),
            item.status,
            json(item.problems),
            json(item.warnings),
            final ? at : null,
          ],
        );
      }
    }, staff(orgId));
    return id;
  }

  /** The organisation's uploads, newest first. */
  async uploads(orgId: OrgId, limit = 50): Promise<readonly UploadSummary[]> {
    return this.#sql.transaction(
      async (tx) =>
        (await tx.query<UploadRow>(`${UPLOAD_SELECT} ${UPLOAD_FROM} WHERE u.org_id = $1 GROUP BY u.org_id, u.id ORDER BY u.created_at DESC, u.id LIMIT $2`, [orgId, limit])).map(
          toSummary,
        ),
      staff(orgId),
    );
  }

  /** One upload with every item's report. */
  async upload(orgId: OrgId, id: string): Promise<UploadDetail | null> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<UploadRow>(`${UPLOAD_SELECT}, u.manifest, u.problems ${UPLOAD_FROM} WHERE u.org_id = $1 AND u.id = $2 GROUP BY u.org_id, u.id`, [orgId, id]);
      const row = rows[0];
      if (row === undefined) return null;
      const items = await tx.query<{
        position: number;
        namespace: ContentNamespace;
        slug: string;
        type: string;
        version: number;
        hash: string;
        title: string;
        status: UploadItemStatus;
        problems: GateProblem[];
        warnings: string[];
        checked_at: string | Date | null;
        c_version: number | null;
        c_hash: string | null;
        c_state: "draft" | "published" | null;
        c_published_version: number | null;
        c_published_hash: string | null;
        c_upload_id: string | null;
      }>(
        `SELECT i.position, i.namespace, i.slug, i.type, i.version, i.hash, i.title, i.status, i.problems, i.warnings, i.checked_at,
                c.version AS c_version, c.hash AS c_hash, c.state AS c_state, c.published_version AS c_published_version,
                c.published_hash AS c_published_hash, c.upload_id AS c_upload_id
           FROM content_upload_items i
           LEFT JOIN content_items c ON c.org_id = i.org_id AND c.namespace = i.namespace AND c.slug = i.slug
          WHERE i.org_id = $1 AND i.upload_id = $2
          ORDER BY i.position`,
        [orgId, id],
      );
      return {
        ...toSummary(row),
        manifest: row.manifest,
        problems: row.problems ?? [],
        items: items.map((i) => ({
          position: Number(i.position),
          namespace: i.namespace,
          slug: i.slug,
          type: i.type,
          version: Number(i.version),
          hash: i.hash,
          title: i.title,
          status: i.status,
          problems: i.problems,
          warnings: i.warnings,
          checkedAt: isoOrNull(i.checked_at),
          current:
            i.c_version === null
              ? null
              : {
                  version: Number(i.c_version),
                  hash: i.c_hash ?? "",
                  state: i.c_state ?? "draft",
                  publishedVersion: i.c_published_version === null ? null : Number(i.c_published_version),
                  publishedHash: i.c_published_hash,
                  uploadId: i.c_upload_id ?? "",
                },
        })),
      };
    }, staff(orgId));
  }

  /**
   * Take the next item that waits for the runner: one pending (and not put
   * off past `at`: `deferItem`), or one whose checker went quiet for
   * `staleMs` (a server that stopped mid-item). Many workers may ask at once;
   * each item goes to one of them.
   */
  async claimNext(orgId: OrgId, staleMs: number, at: Date = new Date()): Promise<ClaimedItem | null> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{
        upload_id: string;
        position: number;
        namespace: ContentNamespace;
        slug: string;
        type: string;
        version: number;
        hash: string;
        item: unknown;
        claimed_at: string | Date;
        gates: GateMode;
        deferrals: number;
      }>(
        `UPDATE content_upload_items i SET status = 'checking', claimed_at = $2
           FROM content_uploads u
          WHERE u.org_id = i.org_id AND u.id = i.upload_id
            AND (i.org_id, i.upload_id, i.position) = (
            SELECT org_id, upload_id, position FROM content_upload_items
             WHERE org_id = $1 AND ${TAKEABLE}
             ORDER BY upload_id, position
             LIMIT 1
             FOR UPDATE SKIP LOCKED)
          RETURNING i.upload_id, i.position, i.namespace, i.slug, i.type, i.version, i.hash, i.item, i.claimed_at, u.gates, i.deferrals`,
        [orgId, at, new Date(at.getTime() - staleMs)],
      );
      const r = rows[0];
      if (r === undefined) return null;
      return {
        uploadId: r.upload_id,
        position: Number(r.position),
        namespace: r.namespace,
        slug: r.slug,
        type: r.type,
        version: Number(r.version),
        hash: r.hash,
        item: r.item,
        claimedAt: iso(r.claimed_at),
        gates: r.gates,
        deferrals: Number(r.deferrals),
      };
    }, staff(orgId));
  }

  /**
   * A worker's word that it is still on an item (PLAN P16): the claim's time
   * moves on to `at`, so no other worker takes the item as gone quiet. The
   * claim comes back with its new time, which proves it from then on; null
   * when it is no longer this worker's (it went quiet too long and another
   * took the item, or the item has its report).
   */
  async touchClaim<C extends Pick<ClaimedItem, "uploadId" | "position" | "claimedAt">>(orgId: OrgId, claim: C, at: Date = new Date()): Promise<C | null> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<{ claimed_at: string | Date }>(
          `UPDATE content_upload_items SET claimed_at = GREATEST(claimed_at, $5::timestamptz)
            WHERE org_id = $1 AND upload_id = $2 AND position = $3 AND status = 'checking' AND claimed_at = $4
            RETURNING claimed_at`,
          [orgId, claim.uploadId, claim.position, claim.claimedAt, at],
        ),
      staff(orgId),
    );
    const r = rows[0];
    return r === undefined ? null : { ...claim, claimedAt: iso(r.claimed_at) };
  }

  /**
   * What a console upload is held to as it comes in (F4-A15): the
   * organisation's items still waiting for the runner or on it, whatever
   * upload or import brought them, and its console uploads since `since` (the
   * repository's content import is not counted: it is not held to the cap).
   */
  async intake(orgId: OrgId, since: Date): Promise<{ readonly waiting: number; readonly uploads: number }> {
    return this.#sql.transaction((tx) => intakeCounts(tx, orgId, since), staff(orgId));
  }

  /**
   * The positions of an upload's items a worker is on now: being checked,
   * under a claim taken or touched at `since` or later (one older is a
   * worker gone quiet, which claimNext takes back).
   */
  async claimedSince(orgId: OrgId, uploadId: string, since: Date): Promise<readonly number[]> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<{ position: number }>(
          `SELECT position FROM content_upload_items WHERE org_id = $1 AND upload_id = $2 AND status = 'checking' AND claimed_at >= $3 ORDER BY position`,
          [orgId, uploadId, since],
        ),
      staff(orgId),
    );
    return rows.map((r) => Number(r.position));
  }

  /** Whether the organisation has an item claimNext would take now: one pending and not put off past `at`, or one whose claim is older than `staleMs`. */
  async claimable(orgId: OrgId, staleMs: number, at: Date = new Date()): Promise<boolean> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<{ found: boolean }>(`SELECT EXISTS (SELECT 1 FROM content_upload_items WHERE org_id = $1 AND ${TAKEABLE}) AS found`, [
          orgId,
          at,
          new Date(at.getTime() - staleMs),
        ]),
      staff(orgId),
    );
    return rows[0]?.found === true;
  }

  /**
   * An upload's items put off now (`deferItem`): how many still wait for
   * their time at `at`, and the first of those times; null when none does.
   */
  async deferred(orgId: OrgId, uploadId: string, at: Date = new Date()): Promise<{ readonly count: number; readonly next: Date | null }> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<{ count: number | string; next: string | Date | null }>(
          `SELECT count(*) AS count, min(not_before) AS next FROM content_upload_items
            WHERE org_id = $1 AND upload_id = $2 AND status = 'pending' AND not_before > $3`,
          [orgId, uploadId, at],
        ),
      staff(orgId),
    );
    const next = rows[0]?.next ?? null;
    return { count: Number(rows[0]?.count ?? 0), next: next === null ? null : new Date(next) };
  }

  /**
   * Put a claimed item off (migration 0089): back to wait, not to be taken
   * before `until`, one more look the runner did not take it at. The worker
   * then goes on to the items behind it. False when the claim is no longer
   * this worker's.
   */
  async deferItem(orgId: OrgId, claim: Pick<ClaimedItem, "uploadId" | "position" | "claimedAt">, until: Date): Promise<boolean> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<{ position: number }>(
          `UPDATE content_upload_items SET status = 'pending', claimed_at = NULL, deferrals = deferrals + 1, not_before = $5
            WHERE org_id = $1 AND upload_id = $2 AND position = $3 AND status = 'checking' AND claimed_at = $4
            RETURNING position`,
          [orgId, claim.uploadId, claim.position, claim.claimedAt, until],
        ),
      staff(orgId),
    );
    return rows.length > 0;
  }

  /** Put a claimed item back to wait, as when the runner could not be reached: not put off, and no look counted against it. */
  async releaseItem(orgId: OrgId, claim: Pick<ClaimedItem, "uploadId" | "position" | "claimedAt">): Promise<void> {
    await this.#sql.transaction(
      (tx) =>
        tx.query(`UPDATE content_upload_items SET status = 'pending', claimed_at = NULL WHERE org_id = $1 AND upload_id = $2 AND position = $3 AND status = 'checking' AND claimed_at = $4`, [
          orgId,
          claim.uploadId,
          claim.position,
          claim.claimedAt,
        ]),
      staff(orgId),
    );
  }

  /**
   * An item's report, from the worker that claimed it. One that passed is
   * kept as a draft by the version rule, decided here again against what is
   * kept now (another upload may have changed it since this one came in).
   * The upload is done when this was its last item.
   */
  async finishItem(
    orgId: OrgId,
    claim: Pick<ClaimedItem, "uploadId" | "position" | "claimedAt">,
    result: { readonly problems: readonly GateProblem[]; readonly warnings: readonly string[]; readonly draft: ContentDraft | null },
    at: Date = new Date(),
  ): Promise<FinishOutcome> {
    return this.#sql.transaction(async (tx) => {
      const mine = await tx.query<{ position: number; warnings: unknown }>(
        `SELECT position, warnings FROM content_upload_items WHERE org_id = $1 AND upload_id = $2 AND position = $3 AND status = 'checking' AND claimed_at = $4 FOR UPDATE`,
        [orgId, claim.uploadId, claim.position, claim.claimedAt],
      );
      if (mine.length === 0) return "lost";
      // The warnings from intake (gates 1, 2 and 11: the language rules, a near duplicate) stay, before the runner's.
      const intake = Array.isArray(mine[0]!.warnings) ? (mine[0]!.warnings as unknown[]).filter((w): w is string => typeof w === "string") : [];
      const warnings = [...intake, ...result.warnings];
      const problems = [...result.problems];
      let status: "passed" | "failed" | "skipped" = problems.length === 0 ? "passed" : "failed";
      if (status === "passed" && result.draft !== null) {
        const kept = await this.#keep(tx, orgId, { ...result.draft, warnings: [...intake, ...result.draft.warnings] }, at);
        if (kept.action === "refuse") {
          problems.push({ gate: "version", message: kept.reason });
          status = "failed";
        } else if (kept.action === "skip") status = "skipped";
      }
      await tx.query(
        `UPDATE content_upload_items SET status = $4, problems = $5, warnings = $6, item = NULL, checked_at = $7
          WHERE org_id = $1 AND upload_id = $2 AND position = $3`,
        [orgId, claim.uploadId, claim.position, status, json(problems), json(warnings), at],
      );
      await tx.query(
        `UPDATE content_uploads SET state = 'done', finished_at = $3
          WHERE org_id = $1 AND id = $2 AND state = 'checking'
            AND NOT EXISTS (SELECT 1 FROM content_upload_items WHERE org_id = $1 AND upload_id = $2 AND status IN ('pending', 'checking'))`,
        [orgId, claim.uploadId, at],
      );
      return status;
    }, staff(orgId));
  }

  /**
   * What earlier imports of the same bundle left waiting for the runner (a run
   * cut off by its timeout, a dropped connection, a cancel), retired once a new
   * import of it is recorded: their pending and checking items fail, superseded
   * by `uploadId`, which checks them again. Otherwise the version rule, which
   * looks only at what is kept, would send each such item to the runner twice:
   * once from the new upload and once from the old. Only uploads from the
   * repository (source repo) are touched. A worker still on one of the items
   * loses it (finishItem says "lost"), and each such upload is done. Gives how
   * many items were retired.
   */
  async supersedeWaiting(orgId: OrgId, uploadId: string, at: Date = new Date()): Promise<number> {
    return this.#sql.transaction(async (tx) => {
      const problem = [{ gate: "version", message: `Superseded by upload ${uploadId}, a later import of this bundle, which checks this item again` }];
      const retired = await tx.query<{ upload_id: string }>(
        `UPDATE content_upload_items i SET status = 'failed', problems = i.problems || $3::jsonb, item = NULL, claimed_at = NULL, checked_at = $4
           FROM content_uploads u, content_uploads mine
          WHERE mine.org_id = $1 AND mine.id = $2 AND mine.source = 'repo'
            AND u.org_id = $1 AND u.id <> $2 AND u.source = 'repo' AND u.bundle_id = mine.bundle_id
            AND i.org_id = u.org_id AND i.upload_id = u.id AND i.status IN ('pending', 'checking')
          RETURNING i.upload_id`,
        [orgId, uploadId, json(problem), at],
      );
      const uploads = [...new Set(retired.map((r) => r.upload_id))];
      if (uploads.length > 0) {
        await tx.query(
          `UPDATE content_uploads u SET state = 'done', finished_at = $3
            WHERE u.org_id = $1 AND u.id = ANY($2) AND u.state = 'checking'
              AND NOT EXISTS (SELECT 1 FROM content_upload_items i WHERE i.org_id = u.org_id AND i.upload_id = u.id AND i.status IN ('pending', 'checking'))`,
          [orgId, uploads, at],
        );
      }
      return retired.length;
    }, staff(orgId));
  }

  async #keep(tx: SqlExecutor, orgId: OrgId, draft: ContentDraft, at: Date): Promise<VersionDecision> {
    const rows = await tx.query<{ version: number; hash: string; published_version: number | null }>(
      `SELECT version, hash, published_version FROM content_items WHERE org_id = $1 AND namespace = $2 AND slug = $3 FOR UPDATE`,
      [orgId, draft.namespace, draft.slug],
    );
    const current = rows[0] === undefined ? null : { version: Number(rows[0].version), hash: rows[0].hash, publishedVersion: rows[0].published_version === null ? null : Number(rows[0].published_version) };
    if (current === null) {
      const foreign = await this.#foreign(tx, orgId, draft.namespace, draft.slug);
      if (foreign !== null) return { action: "refuse", reason: foreign };
    }
    const decision = versionDecision(current, draft);
    if (decision.action === "create") {
      await tx.query(
        `INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, built, upload_id, warnings, state, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'draft', $12, $12)`,
        [orgId, draft.namespace, draft.slug, draft.type, draft.title, draft.version, draft.hash, json(draft.item), json(draft.built), draft.uploadId, json(draft.warnings), at],
      );
    } else if (decision.action === "replace") {
      await tx.query(
        `UPDATE content_items SET type = $4, title = $5, version = $6, hash = $7, item = $8, built = $9, upload_id = $10, warnings = $11, state = 'draft', updated_at = $12
          WHERE org_id = $1 AND namespace = $2 AND slug = $3`,
        [orgId, draft.namespace, draft.slug, draft.type, draft.title, draft.version, draft.hash, json(draft.item), json(draft.built), draft.uploadId, json(draft.warnings), at],
      );
    }
    return decision;
  }

  /** Why a slug the uploads do not own yet cannot be taken: a problem or lesson made another way uses it. Null when it is free. */
  async #foreign(tx: SqlExecutor, orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<string | null> {
    const table = namespace === "lesson" ? "prep_lessons" : "practice_problems";
    const rows = await tx.query<{ id: string }>(`SELECT id FROM ${table} WHERE org_id = $1 AND slug = $2`, [orgId, slug]);
    if (rows.length === 0) return null;
    return `The ${namespace} address "${slug}" is used by a ${namespace} that was not uploaded (a starter pack, or one made in the console). Choose another slug.`;
  }

  // --- what is kept -----------------------------------------------------------------------------

  /** The version rule's view of each slug asked about, and whether a problem or lesson made another way uses it. */
  async standing(orgId: OrgId, keys: readonly { readonly namespace: ContentNamespace; readonly slug: string }[]): Promise<ReadonlyMap<string, { readonly version: number; readonly hash: string; readonly publishedVersion: number | null } | { readonly foreign: string }>> {
    const out = new Map<string, { version: number; hash: string; publishedVersion: number | null } | { foreign: string }>();
    if (keys.length === 0) return out;
    return this.#sql.transaction(async (tx) => {
      const problems = keys.filter((k) => k.namespace === "problem").map((k) => k.slug);
      const lessons = keys.filter((k) => k.namespace === "lesson").map((k) => k.slug);
      const kept = await tx.query<{ namespace: ContentNamespace; slug: string; version: number; hash: string; published_version: number | null }>(
        `SELECT namespace, slug, version, hash, published_version FROM content_items
          WHERE org_id = $1 AND ((namespace = 'problem' AND slug = ANY($2)) OR (namespace = 'lesson' AND slug = ANY($3)))`,
        [orgId, problems, lessons],
      );
      for (const k of kept) out.set(`${k.namespace}:${k.slug}`, { version: Number(k.version), hash: k.hash, publishedVersion: k.published_version === null ? null : Number(k.published_version) });
      const other = [
        ...(await tx.query<{ slug: string }>(`SELECT slug FROM practice_problems WHERE org_id = $1 AND slug = ANY($2)`, [orgId, problems])).map((r) => ({ namespace: "problem" as const, slug: r.slug })),
        ...(await tx.query<{ slug: string }>(`SELECT slug FROM prep_lessons WHERE org_id = $1 AND slug = ANY($2)`, [orgId, lessons])).map((r) => ({ namespace: "lesson" as const, slug: r.slug })),
      ];
      for (const o of other) {
        const key = `${o.namespace}:${o.slug}`;
        if (!out.has(key)) out.set(key, { foreign: `The ${o.namespace} address "${o.slug}" is used by a ${o.namespace} that was not uploaded (a starter pack, or one made in the console). Choose another slug.` });
      }
      return out;
    }, staff(orgId));
  }

  /**
   * Which of these slugs are questions the uploads keep (a draft or published):
   * a DSA or SQL problem or an MCQ, the types a manifest's checkpoint may name
   * (v1.1, D20). A project, a system-design case, a lesson's quiz or hands-on
   * problem and a problem made another way (a starter pack, the console) are not.
   */
  async keptQuestions(orgId: OrgId, slugs: readonly string[]): Promise<ReadonlySet<string>> {
    if (slugs.length === 0) return new Set();
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ slug: string }>(
        `SELECT slug FROM content_items WHERE org_id = $1 AND namespace = 'problem' AND type = ANY($2) AND slug = ANY($3)`,
        [orgId, ["dsa-problem", "sql-problem", "mcq"] satisfies ContentType[], [...new Set(slugs)]],
      );
      return new Set(rows.map((r) => r.slug));
    }, staff(orgId));
  }

  /**
   * Each of these slugs that has a published version: which version, its
   * languages, and its base text as Learn shows it (the live row's title and
   * stem, or a lesson's title and body), for the language rule on a later
   * version (F1-A2). `languages` is null when the kept item is a newer draft,
   * so the published version's item is not kept (the languages of each version
   * are stored from P09, `content_items.languages`); `draft` then gives that
   * draft's version and languages. A slug whose live row is gone is left out.
   */
  async publishedTexts(orgId: OrgId, keys: readonly { readonly namespace: ContentNamespace; readonly slug: string }[]): Promise<ReadonlyMap<string, LiveText>> {
    const out = new Map<string, LiveText>();
    if (keys.length === 0) return out;
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ namespace: ContentNamespace; slug: string; version: number; published_version: number; base: string; translations: string[] | null; title: string | null; body: string | null }>(
        `SELECT c.namespace, c.slug, c.version, c.published_version,
                COALESCE(c.item->>'text_language', 'en') AS base,
                CASE WHEN jsonb_typeof(c.item->'translations') = 'object'
                     THEN ARRAY(SELECT jsonb_object_keys(c.item->'translations')) END AS translations,
                COALESCE(p.title, l.title) AS title, COALESCE(p.question->>'stem', l.body) AS body
           FROM content_items c
           LEFT JOIN practice_problems p ON c.namespace = 'problem' AND p.org_id = c.org_id AND p.id = c.problem_id
           LEFT JOIN prep_lessons l ON c.namespace = 'lesson' AND l.org_id = c.org_id AND l.id = c.lesson_id
          WHERE c.org_id = $1 AND c.published_version IS NOT NULL
            AND ((c.namespace = 'problem' AND c.slug = ANY($2)) OR (c.namespace = 'lesson' AND c.slug = ANY($3)))`,
        [orgId, keys.filter((k) => k.namespace === "problem").map((k) => k.slug), keys.filter((k) => k.namespace === "lesson").map((k) => k.slug)],
      );
      for (const r of rows) {
        if (r.title === null) continue;
        // The kept item's languages: the published version's, or a newer draft's.
        const languages = [r.base, ...(r.translations ?? []).filter((l) => l !== r.base)];
        const published = Number(r.published_version);
        const kept = Number(r.version);
        out.set(`${r.namespace}:${r.slug}`, {
          version: published,
          languages: kept === published ? languages : null,
          ...(kept === published ? {} : { draft: { version: kept, languages } }),
          text: `${r.title}\n${r.body ?? ""}`,
        });
      }
      return out;
    }, staff(orgId));
  }

  /**
   * The translations of every published item, as the duplicate check reads a
   * text (its title and statement, stem or lesson body), by language: what the
   * site has in a language besides each live row's own (F1 L14). From the kept
   * item, which is the published one or a newer draft of it.
   */
  async translatedTexts(orgId: OrgId): Promise<readonly TranslatedText[]> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ namespace: ContentNamespace; slug: string; lang: string; title: string | null; body: string | null; sections: unknown }>(
        `SELECT c.namespace, c.slug, t.key AS lang, t.value->>'title' AS title,
                COALESCE(t.value->>'statement', t.value->>'stem') AS body,
                jsonb_path_query_array(t.value, '$.sections[*].body') AS sections
           FROM content_items c
          CROSS JOIN LATERAL jsonb_each(CASE WHEN jsonb_typeof(c.item->'translations') = 'object' THEN c.item->'translations' ELSE '{}'::jsonb END) t
          WHERE c.org_id = $1 AND c.published_version IS NOT NULL AND jsonb_typeof(t.value) = 'object'
          ORDER BY c.namespace, c.slug, t.key`,
        [orgId],
      );
      return rows.map((r) => {
        const sections = Array.isArray(r.sections) ? r.sections.filter((s): s is string => typeof s === "string").join("\n") : "";
        return { namespace: r.namespace, slug: r.slug, lang: r.lang, text: `${r.title ?? ""}\n${r.body ?? sections}` };
      });
    }, staff(orgId));
  }

  async item(orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<ContentItem | null> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<ItemRow>(`SELECT ${ITEM_COLUMNS} FROM content_items WHERE org_id = $1 AND namespace = $2 AND slug = $3`, [orgId, namespace, slug]);
      return rows[0] === undefined ? null : toItem(rows[0]);
    }, staff(orgId));
  }

  /**
   * Every published item's place in the tracks (its kept item's `placement`),
   * what it was written as, and its hands-on tasks' ids in order: publishing
   * puts a module's items in the order of their positions with this.
   */
  async placements(orgId: OrgId): Promise<readonly PlacedItem[]> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ namespace: ContentNamespace; slug: string; problem_id: string | null; lesson_id: string | null; children: Record<string, string>; placement: unknown; hands_on: unknown }>(
        `SELECT namespace, slug, problem_id, lesson_id, children, item->'placement' AS placement, jsonb_path_query_array(item, '$.hands_on[*].id') AS hands_on
           FROM content_items WHERE org_id = $1 AND published_version IS NOT NULL ORDER BY namespace, slug`,
        [orgId],
      );
      return rows.map((r) => ({
        namespace: r.namespace,
        slug: r.slug,
        problemId: r.problem_id,
        lessonId: r.lesson_id,
        children: r.children,
        placement: Array.isArray(r.placement) ? (r.placement as PlacedItem["placement"]) : [],
        handsOn: Array.isArray(r.hands_on) ? r.hands_on.filter((x): x is string => typeof x === "string") : [],
      }));
    }, staff(orgId));
  }

  /**
   * Mark a version published, where it was written. Refused (false) if the
   * draft changed meanwhile. With `built`, the row keeps that in place of
   * what the gates made, in the same update and under the same guard: the
   * published version's slim built (its tests' reference, not their bytes),
   * as a published version is never published again.
   */
  async markPublished(
    orgId: OrgId,
    key: { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number; readonly hash: string },
    where: { readonly problemId?: string | null; readonly lessonId?: string | null; readonly children?: Readonly<Record<string, string>> },
    by: ContentAuthor,
    at: Date = new Date(),
    built?: unknown,
  ): Promise<boolean> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ slug: string }>(
        `UPDATE content_items
            SET state = 'published', published_version = version, published_hash = hash, published_at = $6, published_by_id = $7, published_by_name = $8,
                problem_id = coalesce($9, problem_id), lesson_id = coalesce($10, lesson_id), children = coalesce($11, children),
                built = coalesce($12::jsonb, built), updated_at = $6
          WHERE org_id = $1 AND namespace = $2 AND slug = $3 AND version = $4 AND hash = $5
          RETURNING slug`,
        [
          orgId,
          key.namespace,
          key.slug,
          key.version,
          key.hash,
          at,
          by.id,
          by.name,
          where.problemId ?? null,
          where.lessonId ?? null,
          where.children === undefined ? null : json(where.children),
          built === undefined ? null : json(built),
        ],
      );
      return rows.length > 0;
    }, staff(orgId));
  }

  // --- tests out of the rows (content-tests-move.ts) ----------------------------------------------

  /**
   * The items whose `built` still holds its tests inline, over `minBytes` of
   * JSON as Postgres writes it (`octet_length((built->'tests')::text)`), by
   * namespace and slug after `after`: what moving tests to storage goes
   * through. `limit` rows are read at a time; those whose tests are not over
   * `minBytes` (or that hold none) are skipped, and `next` goes on past them.
   * `textBytes` is the tests' JSON's size, `storedBytes` what the row's built
   * takes on disk now. With `withBuilt`, the built of each row listed is given
   * back; without it (a dry run) no built leaves Postgres.
   *
   * The WHERE holds no jsonb operator, which would detoast every row's built
   * for every page (inline-tests.ts): the page's keys are chosen first, a row
   * when its built takes more than `storedFloor(minBytes)` on disk, and the
   * tests are measured on those rows alone, each built detoasted once.
   */
  async inlineTests(
    orgId: OrgId,
    options: { readonly after: { readonly namespace: ContentNamespace; readonly slug: string } | null; readonly limit: number; readonly minBytes: number; readonly withBuilt: boolean },
  ): Promise<InlineTestsPage> {
    const limit = Math.max(1, Math.floor(options.limit));
    return this.#sql.transaction(async (tx) => {
      // The key after ('', ''), on the first page: every namespace sorts after the empty string. `k` is the page,
      // chosen with no jsonb operator; OFFSET 0 keeps each lateral a step of its own, so `built->'tests'` is
      // taken once per row of the page, and measured once.
      const rows = await tx.query<{ namespace: ContentNamespace; slug: string; version: number; hash: string; state: "draft" | "published"; stored_bytes: number | string; text_bytes: number | string | null; built: unknown }>(
        `SELECT k.namespace, k.slug, k.version, k.hash, k.state, k.stored_bytes, m.text_bytes,
                CASE WHEN $6::boolean AND m.text_bytes > $7 THEN k.built END AS built
           FROM (SELECT namespace, slug, version, hash, state, pg_column_size(built) AS stored_bytes, built
                   FROM content_items
                  WHERE org_id = $1 AND pg_column_size(built) > $2 AND (namespace, slug) > ($3::text, $4::text)
                  ORDER BY namespace, slug
                  LIMIT $5) k
          CROSS JOIN LATERAL (SELECT k.built->'tests' AS tests OFFSET 0) t
          CROSS JOIN LATERAL (SELECT CASE WHEN jsonb_typeof(t.tests) = 'array' THEN octet_length(t.tests::text) END AS text_bytes OFFSET 0) m
          ORDER BY k.namespace, k.slug`,
        [orgId, storedFloor(options.minBytes), options.after?.namespace ?? "", options.after?.slug ?? "", limit, options.withBuilt, options.minBytes],
      );
      const items: InlineTestsItem[] = [];
      for (const r of rows) {
        if (r.text_bytes === null || Number(r.text_bytes) <= options.minBytes) continue;
        items.push({
          namespace: r.namespace,
          slug: r.slug,
          version: Number(r.version),
          hash: r.hash,
          state: r.state,
          textBytes: Number(r.text_bytes),
          storedBytes: Number(r.stored_bytes),
          ...(options.withBuilt ? { built: r.built } : {}),
        });
      }
      const last = rows.at(-1);
      return { items, next: rows.length < limit || last === undefined ? null : { namespace: last.namespace, slug: last.slug } };
    }, move(orgId));
  }

  /**
   * The lessons whose kept `item` still holds a hands-on task's tests inline,
   * over `minBytes` of JSON as Postgres writes them, by slug after `after`.
   * A task's tests are the item's own, not the gates' (plan 142o, owner, 3 Dec
   * 2026: on staging 84 of 198 sets were over 64 KiB, the item column ~26 MB);
   * a draft written since keeps a large set's reference in their place
   * (content-publish.ts storeHandsOn), and this lists what was written before.
   * `sets` is how many of a lesson's tasks may be over `minBytes`, `textBytes`
   * their tests' JSON together, `storedBytes` what the whole item takes on disk
   * now (its sections and quiz too). With `withItem`, the item of each lesson
   * listed is given back; without it (a dry run) no item leaves Postgres.
   *
   * A task counts when its tests may be over `minBytes` as the move keeps them
   * (`TestSets.keep`'s canonical JSON), not only as Postgres writes them: a
   * hands-on test seldom gives a weight, and canonical JSON writes it
   * (`"weight":1,`, 11 bytes) where Postgres writes a space after each of the
   * four keys' `:` and three `,` within a test and one `,` between tests: at
   * most 3 bytes a test and 1 more over Postgres's text (every other field is
   * dropped or written the same, a number never longer). The move keeps a set
   * listed so but not over inline, as for a built.
   *
   * Paged as `inlineTests` is (inline-tests.ts): the page's keys chosen with
   * no jsonb operator, a lesson when its item takes more than
   * `storedFloor(minBytes)` on disk (every lesson does: the floor is 32 bytes
   * for 64 KiB), and the tasks measured on those rows alone, each item
   * detoasted once.
   */
  async inlineHandsOn(
    orgId: OrgId,
    options: { readonly after: string | null; readonly limit: number; readonly minBytes: number; readonly withItem: boolean },
  ): Promise<InlineHandsOnPage> {
    const limit = Math.max(1, Math.floor(options.limit));
    return this.#sql.transaction(async (tx) => {
      // After '' on the first page: every slug sorts after the empty string. `k` is the page, chosen with no jsonb
      // operator; OFFSET 0 keeps each lateral a step of its own, so `item->'hands_on'` is taken once per row of the
      // page, and each task's tests once per task.
      const rows = await tx.query<{ slug: string; version: number; hash: string; state: "draft" | "published"; stored_bytes: number | string; sets: number | string; text_bytes: number | string; item: unknown }>(
        `SELECT k.slug, k.version, k.hash, k.state, k.stored_bytes, m.sets, m.text_bytes,
                CASE WHEN $5::boolean AND m.sets > 0 THEN k.item END AS item
           FROM (SELECT slug, version, hash, state, pg_column_size(item) AS stored_bytes, item
                   FROM content_items
                  WHERE org_id = $1 AND namespace = 'lesson' AND pg_column_size(item) > $2 AND slug > $3::text
                  ORDER BY slug
                  LIMIT $4) k
          CROSS JOIN LATERAL (SELECT k.item->'hands_on' AS tasks OFFSET 0) h
          CROSS JOIN LATERAL (SELECT count(*) FILTER (WHERE s.over) AS sets, coalesce(sum(s.text_bytes) FILTER (WHERE s.over), 0) AS text_bytes
                                FROM jsonb_array_elements(CASE WHEN jsonb_typeof(h.tasks) = 'array' THEN h.tasks ELSE '[]'::jsonb END) e(task)
                               CROSS JOIN LATERAL (SELECT e.task->'tests' AS tests OFFSET 0) t
                               CROSS JOIN LATERAL (SELECT CASE WHEN jsonb_typeof(t.tests) = 'array' THEN octet_length(t.tests::text) END AS text_bytes,
                                                          CASE WHEN jsonb_typeof(t.tests) = 'array' THEN jsonb_array_length(t.tests) END AS n OFFSET 0) z
                               CROSS JOIN LATERAL (SELECT z.text_bytes, coalesce(z.text_bytes + 3 * z.n + 1 > $6, false) AS over OFFSET 0) s) m
          ORDER BY k.slug`,
        [orgId, storedFloor(options.minBytes), options.after ?? "", limit, options.withItem, options.minBytes],
      );
      const items: InlineHandsOnItem[] = [];
      for (const r of rows) {
        if (Number(r.sets) === 0) continue;
        items.push({
          slug: r.slug,
          version: Number(r.version),
          hash: r.hash,
          state: r.state,
          sets: Number(r.sets),
          textBytes: Number(r.text_bytes),
          storedBytes: Number(r.stored_bytes),
          ...(options.withItem ? { item: r.item } : {}),
        });
      }
      const last = rows.at(-1);
      return { items, next: rows.length < limit || last === undefined ? null : last.slug };
    }, move(orgId));
  }

  /**
   * Put a slim item (its hands-on tasks' large tests as their reference) in
   * place of a lesson's, only at the version and hash it was read at. False
   * when it changed since. The hash stays the uploaded item's, so the same
   * version and content uploaded again is still skipped.
   */
  async slimItem(orgId: OrgId, key: { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number; readonly hash: string }, item: unknown): Promise<boolean> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ slug: string }>(
        `UPDATE content_items SET item = $6 WHERE org_id = $1 AND namespace = $2 AND slug = $3 AND version = $4 AND hash = $5 RETURNING slug`,
        [orgId, key.namespace, key.slug, key.version, key.hash, json(item)],
      );
      return rows.length > 0;
    }, move(orgId));
  }

  /** Put a slim built (its tests' reference) in place of an item's, only at the version and hash it was read at. False when it changed since. */
  async slimBuilt(orgId: OrgId, key: { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number; readonly hash: string }, built: unknown): Promise<boolean> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ slug: string }>(
        `UPDATE content_items SET built = $6 WHERE org_id = $1 AND namespace = $2 AND slug = $3 AND version = $4 AND hash = $5 RETURNING slug`,
        [orgId, key.namespace, key.slug, key.version, key.hash, json(built)],
      );
      return rows.length > 0;
    }, move(orgId));
  }

  /**
   * Published problems whose practice row has no tests: what an older server
   * leaves when it publishes a draft whose tests are in storage (it reads
   * `built.tests` alone, and finds none). Where the item is still that
   * version (`state` published), its built names the stored set and
   * `storedTests` is it. Where a newer version has come in as a draft since
   * (`state` draft), the built is that version's and the published one's
   * reference is gone: `storedTests` is null, and only publishing the draft
   * gives the problem tests again. `seen` is the practice row's `updated_at`
   * as read, to replace its question only if nothing changed it since.
   *
   * A page at a time, like `inlineTests`: `limit` published problems by slug
   * after `after`, chosen with no jsonb operator in the WHERE; `next` goes on
   * past the ones not listed. Their practice questions are looked at on those
   * rows alone, and only a bare one's question, and its item's `storedTests`,
   * leave Postgres. Before a move has slimmed anything (a dry run) the
   * questions still hold their tests: read as one statement, this detoasted
   * every joined question several times over, and every published built,
   * under one statement timeout.
   */
  async testlessPublished(orgId: OrgId, options: { readonly after: string | null; readonly limit: number }): Promise<TestlessPage> {
    const limit = Math.max(1, Math.floor(options.limit));
    return this.#sql.transaction(async (tx) => {
      // After '' on the first page: every slug sorts after the empty string. OFFSET 0: `bare` is worked out once a row.
      const rows = await tx.query<{ slug: string; problem_id: string; state: "draft" | "published"; version: number; published_version: number; bare: boolean; stored: unknown; question: unknown; seen: string | null }>(
        `SELECT k.slug, k.problem_id, k.state, k.version, k.published_version, b.bare,
                CASE WHEN b.bare AND k.state = 'published' THEN k.built->'storedTests' END AS stored,
                CASE WHEN b.bare THEN p.question END AS question, p.updated_at::text AS seen
           FROM (SELECT slug, problem_id, state, version, published_version, built
                   FROM content_items
                  WHERE org_id = $1 AND namespace = 'problem' AND published_version IS NOT NULL AND slug > $2::text
                  ORDER BY slug
                  LIMIT $3) k
           LEFT JOIN practice_problems p ON p.org_id = $1 AND p.id = k.problem_id
          CROSS JOIN LATERAL (SELECT coalesce(p.question->>'kind' = 'code' AND NOT (p.question ? 'storedTests')
                                              AND (jsonb_typeof(p.question->'tests') IS DISTINCT FROM 'array' OR jsonb_array_length(p.question->'tests') = 0), false) AS bare
                                OFFSET 0) b
          ORDER BY k.slug`,
        [orgId, options.after ?? "", limit],
      );
      const items: TestlessProblem[] = [];
      for (const r of rows) {
        // A published item is listed only while its built names a stored set (`jsonb_typeof(built->'storedTests') = 'object'`).
        if (!r.bare || r.seen === null || (r.state === "published" && !isObject(r.stored))) continue;
        items.push({
          slug: r.slug,
          problemId: r.problem_id,
          state: r.state,
          version: Number(r.version),
          publishedVersion: Number(r.published_version),
          storedTests: r.state === "published" ? r.stored : null,
          question: r.question,
          seen: r.seen,
        });
      }
      const last = rows.at(-1);
      return { items, next: rows.length < limit || last === undefined ? null : last.slug };
    }, move(orgId));
  }

  // --- the live rows' text again (content-reproject.ts) ---------------------------------------------

  /**
   * The published items, `limit` at a time by namespace and slug after
   * `after`, for writing their live rows' text again as publishing writes it
   * now (plan 142p): a re-import skips an unchanged version, so the rows keep
   * the text the server that published them wrote. Where the item kept is the
   * published version (its version and hash), the item, an MCQ's solver
   * values (`built.values`, which its text is filled from) and the live row's
   * text and `updated_at` as read; where a newer version is kept as a draft
   * over it, the published version's item is gone, and only the versions.
   *
   * Paged as `inlineTests` is (inline-tests.ts): the WHERE holds no jsonb
   * operator, and the item (and an MCQ's values) are read on the page's rows
   * alone; never the built's tests.
   */
  async liveTexts(orgId: OrgId, options: { readonly after: { readonly namespace: ContentNamespace; readonly slug: string } | null; readonly limit: number }): Promise<LiveTextsPage> {
    const limit = Math.max(1, Math.floor(options.limit));
    return this.#sql.transaction(async (tx) => {
      // The key after ('', ''), on the first page: every namespace sorts after the empty string. `k` is the page.
      const rows = await tx.query<{
        namespace: ContentNamespace;
        slug: string;
        type: ContentType;
        version: number;
        published_version: number;
        kept: boolean;
        item: unknown;
        values: unknown;
        row_id: string | null;
        text: string | null;
        seen: string | null;
      }>(
        `SELECT k.namespace, k.slug, k.type, k.version, k.published_version, k.kept,
                CASE WHEN k.kept THEN k.item END AS item,
                CASE WHEN k.kept AND k.type = 'mcq' THEN k.built->'values' END AS values,
                coalesce(p.id, l.id) AS row_id,
                CASE WHEN k.kept THEN coalesce(p.editorial, l.body) END AS text,
                coalesce(p.updated_at, l.updated_at)::text AS seen
           FROM (SELECT namespace, slug, type, version, published_version, problem_id, lesson_id, item, built,
                        version = published_version AND hash = published_hash AS kept
                   FROM content_items
                  WHERE org_id = $1 AND published_version IS NOT NULL AND (namespace, slug) > ($2::text, $3::text)
                  ORDER BY namespace, slug
                  LIMIT $4) k
           LEFT JOIN practice_problems p ON k.namespace = 'problem' AND p.org_id = $1 AND p.id = k.problem_id
           LEFT JOIN prep_lessons l ON k.namespace = 'lesson' AND l.org_id = $1 AND l.id = k.lesson_id
          ORDER BY k.namespace, k.slug`,
        [orgId, options.after?.namespace ?? "", options.after?.slug ?? "", limit],
      );
      const items = rows.map(
        (r): LiveTextItem => ({
          namespace: r.namespace,
          slug: r.slug,
          type: r.type,
          version: Number(r.version),
          publishedVersion: Number(r.published_version),
          item: r.kept ? r.item : null,
          values: r.kept && isObject(r.values) ? (r.values as Readonly<Record<string, unknown>>) : null,
          row: r.row_id === null || r.seen === null ? null : { id: r.row_id, text: r.text ?? "", seen: r.seen },
        }),
      );
      const last = rows.at(-1);
      return { items, next: rows.length < limit || last === undefined ? null : { namespace: last.namespace, slug: last.slug } };
    }, move(orgId));
  }
}

/** A page of `ContentStore.liveTexts`. */
export interface LiveTextsPage {
  /** The published items read, by namespace and slug. */
  readonly items: readonly LiveTextItem[];
  /** Where the next page starts: the last item read. Null when this page read the last. */
  readonly next: { readonly namespace: ContentNamespace; readonly slug: string } | null;
}

/** A published item and its live row's text (`ContentStore.liveTexts`). */
export interface LiveTextItem {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: ContentType;
  /** The version kept: a newer draft's, when it is over `publishedVersion`. */
  readonly version: number;
  readonly publishedVersion: number;
  /** The published version's item, when it is the one kept; null when a newer version is kept as a draft over it. */
  readonly item: unknown;
  /** An MCQ's solver values for its default set, kept with its built; null for any other item. */
  readonly values: Readonly<Record<string, unknown>> | null;
  /**
   * The practice problem (DSA, SQL, MCQ) or lesson it was written to: its id, its editorial or body (empty when the
   * item is not the one kept), and its `updated_at` as read, for a guarded write. Null when the row is gone.
   */
  readonly row: { readonly id: string; readonly text: string; readonly seen: string } | null;
}

/** A JSON object, as `jsonb_typeof` names one: not null, not an array. */
const isObject = (value: unknown): boolean => typeof value === "object" && value !== null && !Array.isArray(value);

/** A page of `ContentStore.inlineTests`. */
export interface InlineTestsPage {
  /** The rows read whose inline tests are over the size asked, in order. */
  readonly items: readonly InlineTestsItem[];
  /** Where the next page starts: the last row read, listed or skipped. Null when this page read the last. */
  readonly next: { readonly namespace: ContentNamespace; readonly slug: string } | null;
}

/** A page of `ContentStore.testlessPublished`. */
export interface TestlessPage {
  /** The published problems read whose practice row has no tests, by slug. */
  readonly items: readonly TestlessProblem[];
  /** Where the next page starts: the last slug read, listed or not. Null when this page read the last. */
  readonly next: string | null;
}

/** A published problem with no tests in its practice row (`ContentStore.testlessPublished`). */
export interface TestlessProblem {
  readonly slug: string;
  readonly problemId: string;
  /** published: the item is still the version live, and `storedTests` is its built's. draft: a newer version waits as a draft. */
  readonly state: "draft" | "published";
  /** The item's version now: the draft's, when `state` is draft. */
  readonly version: number;
  /** The version live on the site. */
  readonly publishedVersion: number;
  /** The item's stored reference, when `state` is published; null when a draft holds the item. */
  readonly storedTests: unknown;
  readonly question: unknown;
  readonly seen: string;
}

/** A page of `ContentStore.inlineHandsOn`. */
export interface InlineHandsOnPage {
  /** The lessons read with a hands-on task's tests inline over the size asked, by slug. */
  readonly items: readonly InlineHandsOnItem[];
  /** Where the next page starts: the last slug read, listed or skipped. Null when this page read the last. */
  readonly next: string | null;
}

/** A lesson whose kept item holds a hands-on task's tests inline (`ContentStore.inlineHandsOn`). */
export interface InlineHandsOnItem {
  readonly slug: string;
  readonly version: number;
  readonly hash: string;
  readonly state: "draft" | "published";
  /** How many of its tasks hold tests that may be over the size asked as canonical JSON (Postgres's text, and 3 bytes a test and 1). */
  readonly sets: number;
  /** Those tasks' tests' JSON as Postgres writes it (`octet_length((task->'tests')::text)`), together, in bytes. */
  readonly textBytes: number;
  /** What the lesson's whole item takes on disk now, compressed or not: its text as well as its tests. */
  readonly storedBytes: number;
  /** With `withItem` only: the item read, its tests inline. */
  readonly item?: unknown;
}

/** An item whose built holds its tests inline (`ContentStore.inlineTests`). */
export interface InlineTestsItem {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly version: number;
  readonly hash: string;
  readonly state: "draft" | "published";
  /** The inline tests' JSON as Postgres writes it (`octet_length((built->'tests')::text)`), in bytes: a little more than JSON.stringify's. */
  readonly textBytes: number;
  /** What the row's built takes on disk now, compressed or not. */
  readonly storedBytes: number;
  /** With `withBuilt` only: the built read, with its inline tests. */
  readonly built?: unknown;
}
