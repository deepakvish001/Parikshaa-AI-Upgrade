import { codeLimitsProblems, type CodeLimits, type OrgId, type TextLanguage } from "@parikshaa/core";
import { LearnStageTestsStore } from "./learn-stage-tests-store.js";
import { z } from "zod";
import { moveTimeout, storedFloor } from "./inline-tests.js";
import { problemTextOverlay, type PracticeScope, type ProblemTextOverlay } from "./practice-store.js";
import { lessonTextOverlay, moduleTextOverlay, trackTextOverlay, type LessonTextOverlay, type ModuleTextOverlay, type TrackTextOverlay } from "./prep-store.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";
import { storedTranslations, translationsOf, type Translations } from "./translations.js";
import { ContentMediaStore, type MediaFrom, type MediaLock, type MediaText, type MediaTier, type MediaUseInput } from "./media-store.js";
import { VisualStore, type StoredVisualKind, type VisualAlt, type VisualFrom, type VisualInput, type VisualLock, type VisualSize, type VisualSource } from "./visual-store.js";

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
export type ContentType = "dsa-problem" | "sql-problem" | "web-problem" | "mcq" | "lesson" | "project" | "system-design";
export const CONTENT_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem", "mcq", "lesson", "project", "system-design"];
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
  /**
   * Its languages, its own first, then those it has a translation in (plan H3). The database works them out from the
   * item it keeps (migration 0079's trigger), so this is what an item whose report is final at intake (failed,
   * skipped: no item kept) has; absent, none.
   */
  readonly languages?: readonly string[];
  /** The pictures it names, by key, as intake resolved them (migration 0082 `content_upload_items.media`; plan P18). */
  readonly media?: Readonly<Record<string, UploadPicture>>;
}

/**
 * A picture an upload's item names (plan P18; F3 §3.3 step 5): a file the upload brought, by the SHA-256 of its bytes
 * as uploaded and the size its header gives (the worker encodes it), or a picture the library has already, by its
 * hash (`media: <sha256>`).
 */
export type UploadPicture = { readonly source_sha256: string; readonly width: number; readonly height: number } | { readonly sha256: string };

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
  /** The picture files its waiting items name, kept for the worker phase (migration 0096), once each by their hash. */
  readonly files?: readonly { readonly sourceSha256: string; readonly bytes: Uint8Array }[];
  /**
   * The console editor's save (TP1 L6, plan P29a-lite): what the item's slug must hold as the upload is recorded, checked in
   * its transaction, else ContentChanged and nothing is kept. `current` null: nothing may be kept under the slug yet (a new
   * item). Either way no other upload of the slug may still wait for its checks. Only with `caps` (a console upload).
   */
  readonly expect?: { readonly namespace: ContentNamespace; readonly slug: string; readonly current: { readonly version: number; readonly hash: string } | null };
}

/**
 * The console editor's save refused as it was recorded (UploadDraft.expect): `changed`, the item is not the version it was
 * read at; `taken`, a new item's slug is kept already; `checking`, another save or upload of it still waits for its checks.
 */
export class ContentChanged extends Error {
  constructor(readonly reason: "changed" | "taken" | "checking") {
    super(
      reason === "taken"
        ? "Something is kept under this address already: open it from the content list"
        : reason === "checking"
          ? "Another save of this item is still being checked: wait for its report, then open it again"
          : "Someone saved this item since you opened it: open it again to see their version",
    );
    this.name = "ContentChanged";
  }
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
  /** The item's languages, its own first, then those it has a translation in (plan H3); none when it could not be read. */
  readonly languages: readonly string[];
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
  /** The pictures it names, as intake resolved them (`UploadItemDraft.media`); none: `{}`. */
  readonly media: Readonly<Record<string, UploadPicture>>;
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

/** A kept item as publishing reads it (`ContentStore.itemsLive`). */
export interface LiveItem extends ContentItem {
  /** SHA-256 of the stored test set its live problem's row names; null when it has none (inline, a lesson, not live yet). */
  readonly liveTests: string | null;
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

/** The version kept under a slug, as the text-only path reads it (`ContentStore.keptGates`). */
export interface KeptGates {
  readonly type: ContentType;
  readonly version: number;
  readonly hash: string;
  readonly item: unknown;
  readonly built: unknown;
  /** The runner gates its upload ran. */
  readonly gates: GateMode;
  /**
   * Its warnings as kept: its intake's (the language rules, a near duplicate, the editorial's length), the runner's
   * gates' and the projection's. The text-only path passes the runner's on (content-uploads.ts `gateWarning`).
   */
  readonly warnings: readonly string[];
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
  /** The pictures it names, by their hash in the library (`content_items.media`, so no sweep takes them); absent, none. */
  readonly media?: readonly string[];
}

/**
 * A published page's search fields (migration 0090; docs/content/CONTENT-FORMAT.md §2j, tracker 142w): what a search
 * result shows for the problem's or lesson's page, in English. As `common.schema.json#/$defs/seo` has them: a title of
 * 10-60 characters, a description of 120-155, 4-8 keywords of 2-60 characters each, one phrase (no comma, no line
 * break), none twice in any case. Strict: nothing else is kept, and 0090's CHECK holds the same keys.
 */
export const contentSeo = z
  .object({
    title: z.string().min(10).max(60),
    description: z.string().min(120).max(155),
    keywords: z
      .array(
        z
          .string()
          .min(2)
          .max(60)
          .regex(/^[^,\n\r]+$/),
      )
      .min(4)
      .max(8)
      .refine((k) => new Set(k.map((x) => x.toLowerCase())).size === k.length, "a keyword twice"),
  })
  .strict();

export interface ContentSeo {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

/** A row's `seo` as the store keeps it, or null: none, or a value that is not `contentSeo`'s shape (never written so). */
export function seoOf(value: unknown): ContentSeo | null {
  const parsed = contentSeo.safeParse(value);
  return parsed.success ? parsed.data : null;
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

/** UploadDraft.expect, under the intake lock: the slug as the editor read it, and nothing of it waiting. */
async function expectKept(tx: SqlExecutor, orgId: OrgId, expect: NonNullable<UploadDraft["expect"]>): Promise<void> {
  const kept = await tx.query<{ version: number; hash: string }>(`SELECT version, hash FROM content_items WHERE org_id = $1 AND namespace = $2 AND slug = $3 FOR UPDATE`, [
    orgId,
    expect.namespace,
    expect.slug,
  ]);
  const now = kept[0];
  if (expect.current === null && now !== undefined) throw new ContentChanged("taken");
  if (expect.current !== null && (now === undefined || Number(now.version) !== expect.current.version || now.hash !== expect.current.hash)) throw new ContentChanged("changed");
  const waiting = await tx.query(`SELECT 1 FROM content_upload_items WHERE org_id = $1 AND namespace = $2 AND slug = $3 AND status IN ('pending', 'checking') LIMIT 1`, [
    orgId,
    expect.namespace,
    expect.slug,
  ]);
  if (waiting.length > 0) throw new ContentChanged("checking");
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

/** How many of an upload's items one INSERT writes. */
const ITEMS_A_QUERY = 25;

export class ContentStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;
  /** The timed tests a manifest declares (migration 0116), on the same database: publishing writes them. */
  readonly stageTests: LearnStageTestsStore;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
    this.stageTests = new LearnStageTestsStore(sql, options);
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
        if (draft.expect !== undefined) await expectKept(tx, orgId, draft.expect);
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
      // Several rows a query, each one's values as its own parameters: a round trip an item is most of a stage's intake.
      for (let from = 0; from < draft.items.length; from += ITEMS_A_QUERY) {
        const some = draft.items.slice(from, from + ITEMS_A_QUERY);
        const values = some.map((item, i) => {
          const final = item.status !== "pending";
          return [
            from + i,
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
            [...(item.languages ?? [])],
            json(final ? {} : (item.media ?? {})),
          ];
        });
        let n = 2;
        const rows = values.map((row) => `($1, $2, ${row.map(() => `$${++n}`).join(", ")})`);
        await tx.query(
          `INSERT INTO content_upload_items (org_id, upload_id, position, namespace, slug, type, version, hash, title, item, status, problems, warnings, checked_at, languages, media)
           VALUES ${rows.join(", ")}`,
          [orgId, id, ...values.flat()],
        );
      }
      // The picture files its waiting items name (plan P18): the worker phase encodes them.
      const files = new Map((draft.files ?? []).map((f) => [f.sourceSha256, f.bytes] as const));
      for (const [sha, bytes] of files) {
        await tx.query(`INSERT INTO content_upload_files (org_id, upload_id, source_sha256, bytes) VALUES ($1, $2, $3, $4)`, [orgId, id, sha, Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength)]);
      }
    }, staff(orgId));
    return id;
  }

  /** A picture file an upload brought (migration 0096), by its hash as uploaded; null when it is not kept (gone with its upload's last item). */
  async uploadFile(orgId: OrgId, uploadId: string, sourceSha256: string): Promise<Uint8Array | null> {
    const rows = await this.#sql.transaction(
      (tx) => tx.query<{ bytes: Uint8Array }>(`SELECT bytes FROM content_upload_files WHERE org_id = $1 AND upload_id = $2 AND source_sha256 = $3`, [orgId, uploadId, sourceSha256]),
      staff(orgId),
    );
    return rows[0] === undefined ? null : new Uint8Array(rows[0].bytes);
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
        languages: string[] | null;
        c_version: number | null;
        c_hash: string | null;
        c_state: "draft" | "published" | null;
        c_published_version: number | null;
        c_published_hash: string | null;
        c_upload_id: string | null;
      }>(
        `SELECT i.position, i.namespace, i.slug, i.type, i.version, i.hash, i.title, i.status, i.problems, i.warnings, i.checked_at, i.languages,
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
          languages: i.languages ?? [],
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
        media: unknown;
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
          RETURNING i.upload_id, i.position, i.namespace, i.slug, i.type, i.version, i.hash, i.item, i.claimed_at, u.gates, i.deferrals, i.media`,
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
        media: isObject(r.media) ? (r.media as Record<string, UploadPicture>) : {},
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
   * The upload is done when this was its last item: looked at once the report
   * is committed, so of two workers reporting its last two items at once, the
   * later to commit sees both (and only the last ones hold the upload's row,
   * not every item in its turn).
   */
  async finishItem(
    orgId: OrgId,
    claim: Pick<ClaimedItem, "uploadId" | "position" | "claimedAt">,
    result: { readonly problems: readonly GateProblem[]; readonly warnings: readonly string[]; readonly draft: ContentDraft | null },
    at: Date = new Date(),
  ): Promise<FinishOutcome> {
    const outcome = await this.#sql.transaction(async (tx): Promise<FinishOutcome> => {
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
        // The pictures the kept version names (`content_items.media`), so the sweep never takes a draft's (plan P18).
        else await new ContentMediaStore(tx).setItemMedia(tx, orgId, result.draft.namespace, result.draft.slug, result.draft.media ?? [], at);
      }
      await tx.query(
        `UPDATE content_upload_items SET status = $4, problems = $5, warnings = $6, item = NULL, checked_at = $7
          WHERE org_id = $1 AND upload_id = $2 AND position = $3`,
        [orgId, claim.uploadId, claim.position, status, json(problems), json(warnings), at],
      );
      return status;
    }, staff(orgId));
    if (outcome !== "lost") {
      await this.#sql.transaction(async (tx) => {
        const waiting = await tx.query(`SELECT 1 FROM content_upload_items WHERE org_id = $1 AND upload_id = $2 AND status IN ('pending', 'checking') LIMIT 1`, [orgId, claim.uploadId]);
        if (waiting.length === 0) await this.#settle(tx, orgId, [claim.uploadId], at);
      }, staff(orgId));
    }
    return outcome;
  }

  /**
   * An upload still "checking" with no item left to check, done: what its last
   * item's report does (finishItem), for one that ended without it (before
   * `#settle` held the upload, two last items reported in the same moment left
   * it so). Whether it was one.
   */
  async settleUpload(orgId: OrgId, uploadId: string, at: Date = new Date()): Promise<boolean> {
    return this.#sql.transaction(async (tx) => (await this.#settle(tx, orgId, [uploadId], at)) > 0, staff(orgId));
  }

  /**
   * The uploads none of whose items waits any more, done, and their picture
   * files dropped; how many. Each upload is held first, after its items were
   * written: two workers reporting the last two items in the same moment each
   * saw the other's still being checked, and neither closed the upload (the
   * import of 25 December waited six hours for it). Held, the second looks once
   * the first has committed. Items before uploads, uploads by id: the order
   * every writer here takes, so none waits for another in a ring.
   */
  async #settle(tx: SqlExecutor, orgId: OrgId, uploads: readonly string[], at: Date): Promise<number> {
    await tx.query(`SELECT id FROM content_uploads WHERE org_id = $1 AND id = ANY($2) ORDER BY id FOR NO KEY UPDATE`, [orgId, uploads]);
    const done = await tx.query<{ id: string }>(
      `UPDATE content_uploads u SET state = 'done', finished_at = $3
        WHERE u.org_id = $1 AND u.id = ANY($2) AND u.state = 'checking'
          AND NOT EXISTS (SELECT 1 FROM content_upload_items i WHERE i.org_id = u.org_id AND i.upload_id = u.id AND i.status IN ('pending', 'checking'))
        RETURNING u.id`,
      [orgId, uploads, at],
    );
    await this.#dropFiles(tx, orgId, uploads);
    return done.length;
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
      if (uploads.length > 0) await this.#settle(tx, orgId, uploads, at);
      return retired.length;
    }, staff(orgId));
  }

  /** The picture files of the uploads none of whose items waits any more: the worker phase has encoded what it took (migration 0096). */
  async #dropFiles(tx: SqlExecutor, orgId: OrgId, uploads: readonly string[]): Promise<void> {
    await tx.query(
      `DELETE FROM content_upload_files f
        WHERE f.org_id = $1 AND f.upload_id = ANY($2)
          AND NOT EXISTS (SELECT 1 FROM content_upload_items i WHERE i.org_id = f.org_id AND i.upload_id = f.upload_id AND i.status IN ('pending', 'checking'))`,
      [orgId, uploads],
    );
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
        [orgId, ["dsa-problem", "sql-problem", "web-problem", "mcq"] satisfies ContentType[], [...new Set(slugs)]],
      );
      return new Set(rows.map((r) => r.slug));
    }, staff(orgId));
  }

  /**
   * What the version kept under a slug was checked with, for the text-only path (content-uploads.ts `gateInputs`):
   * its type, version, hash, item, built and warnings, and the runner gates its upload ran (`full` or `produce`). Null when nothing is kept under the slug.
   */
  async keptGates(orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<KeptGates | null> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ type: ContentType; version: number; hash: string; item: unknown; built: unknown; warnings: unknown; gates: GateMode }>(
        `SELECT c.type, c.version, c.hash, c.item, c.built, c.warnings, u.gates
           FROM content_items c
           JOIN content_uploads u ON u.org_id = c.org_id AND u.id = c.upload_id
          WHERE c.org_id = $1 AND c.namespace = $2 AND c.slug = $3`,
        [orgId, namespace, slug],
      );
      const r = rows[0];
      if (r === undefined) return null;
      const warnings = Array.isArray(r.warnings) ? r.warnings.filter((w): w is string => typeof w === "string") : [];
      return { type: r.type, version: Number(r.version), hash: r.hash, item: r.item, built: r.built, warnings, gates: r.gates };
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
   * The items kept under these keys, by `namespace:slug`, each with the stored test set its live problem's row names
   * now (`liveTests`): what publishing reads, in one query.
   */
  async itemsLive(orgId: OrgId, keys: readonly { readonly namespace: ContentNamespace; readonly slug: string }[]): Promise<ReadonlyMap<string, LiveItem>> {
    if (keys.length === 0) return new Map();
    return this.#sql.transaction(async (tx) => {
      const of = (namespace: ContentNamespace) => keys.filter((k) => k.namespace === namespace).map((k) => k.slug);
      const rows = await tx.query<ItemRow & { live_tests: string | null }>(
        `SELECT ${ITEM_COLUMNS},
                (SELECT p.question->'storedTests'->>'sha256' FROM practice_problems p WHERE p.org_id = content_items.org_id AND p.id = content_items.problem_id) AS live_tests
           FROM content_items
          WHERE org_id = $1 AND ((namespace = 'problem' AND slug = ANY($2)) OR (namespace = 'lesson' AND slug = ANY($3)))`,
        [orgId, of("problem"), of("lesson")],
      );
      return new Map(rows.map((r) => [`${r.namespace}:${r.slug}`, { ...toItem(r), liveTests: r.live_tests }]));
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
   * now (plan 142p), with their texts in other languages (plan H3): a
   * re-import skips an unchanged version, so the rows keep the text the server
   * that published them wrote. Where the item kept is the published version
   * (its version and hash): the item; what of its built its text needs (an
   * MCQ's solver values, which its text is filled from; a DSA or SQL
   * problem's visible tests without their input and output, or its stored
   * set's reference with the samples, which its examples' explanations go
   * on); the live row's text, language, translations and `updated_at` as
   * read; and a lesson's quiz and hands-on problems' rows (`children`). A
   * DSA problem's traced dry runs (`built.visuals`, which its editorial's
   * markers and its `content_visuals` rows are made from: lane 3A), with the
   * input and output of each visible test one of its item's visuals traces
   * (`{"test": "samples-1"}`: a doc is current only for the input it was
   * built from, content-visuals.ts); the row's live visuals as
   * `content_visuals` holds them, without their docs; the pictures the worker
   * phase added to the library (`built.media`, by key) and the row's and its
   * quiz and hands-on problems' picture uses (`content_media_uses`, plan
   * P20b). Where a newer version is kept as a draft over it, the published
   * version's item is gone, and only the versions.
   *
   * Paged as `inlineTests` is (inline-tests.ts): the WHERE holds no jsonb
   * operator, and the item (and what of the built is read) are read on the
   * page's rows alone; never a hidden test, nor a visible test's input or
   * output but a traced one's (a sample, which every learner reads).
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
        shown: unknown;
        stored: unknown;
        visuals: unknown;
        pictures: unknown;
        children: Record<string, string> | null;
        row_id: string | null;
        text: string | null;
        text_language: string | null;
        translations: unknown;
        fit: LiveFit | null;
        limits: unknown;
        seo: unknown;
        live_visuals: unknown;
        live_media: unknown;
        seen: string | null;
      }>(
        `SELECT k.namespace, k.slug, k.type, k.version, k.published_version, k.kept,
                CASE WHEN k.kept THEN k.item END AS item,
                CASE WHEN k.kept AND k.type = 'mcq' THEN k.built->'values' END AS values,
                CASE WHEN k.kept AND k.type IN ('dsa-problem', 'sql-problem', 'web-problem') AND jsonb_typeof(k.built->'tests') = 'array'
                     THEN (SELECT coalesce(jsonb_agg(CASE WHEN t->>'id' IN (SELECT v->'data'->'input'->>'test'
                                                                             FROM jsonb_array_elements(CASE WHEN k.type = 'dsa-problem' AND jsonb_typeof(k.item->'visuals') = 'array'
                                                                                                            THEN k.item->'visuals' ELSE '[]'::jsonb END) AS v)
                                                          THEN t ELSE t - 'input' - 'expected' END ORDER BY n), '[]'::jsonb)
                             FROM jsonb_array_elements(k.built->'tests') WITH ORDINALITY AS x(t, n)
                            WHERE t->'hidden' = 'false'::jsonb) END AS shown,
                CASE WHEN k.kept AND k.type IN ('dsa-problem', 'sql-problem', 'web-problem') AND jsonb_typeof(k.built->'storedTests') = 'object' THEN k.built->'storedTests' END AS stored,
                CASE WHEN k.kept AND k.type = 'dsa-problem' AND jsonb_typeof(k.built->'visuals') = 'array' THEN k.built->'visuals' END AS visuals,
                CASE WHEN k.kept AND jsonb_typeof(k.built->'media') = 'object' THEN k.built->'media' END AS pictures,
                CASE WHEN k.kept THEN k.children END AS children,
                coalesce(p.id, l.id) AS row_id,
                CASE WHEN k.kept THEN coalesce(p.editorial, l.body) END AS text,
                coalesce(p.text_language, l.text_language) AS text_language,
                CASE WHEN k.kept THEN coalesce(p.translations, l.translations) END AS translations,
                CASE WHEN k.kept AND p.id IS NOT NULL THEN ${fitOf("p.question")} END AS fit,
                CASE WHEN k.kept THEN p.question->'limits' END AS limits,
                CASE WHEN k.kept THEN coalesce(p.seo, l.seo) END AS seo,
                CASE WHEN k.kept THEN (SELECT coalesce(jsonb_agg(jsonb_build_object('key', v.visual_key, 'kind', v.kind, 'source', v.source, 'lockedWith', v.locked_with,
                                                                     'alt', v.alt, 'size', v.size, 'hash', v.hash, 'bytes', v.bytes, 'frames', v.frames,
                                                                     'itemSlug', v.item_slug, 'itemVersion', v.item_version) ORDER BY v.visual_key), '[]'::jsonb)
                                         FROM content_visuals v
                                        WHERE v.org_id = $1 AND (v.problem_id = p.id OR v.lesson_id = l.id)) END AS live_visuals,
                CASE WHEN k.kept THEN (SELECT ${LIVE_MEDIA} FROM content_media_uses u WHERE u.org_id = $1 AND (u.problem_id = p.id OR u.lesson_id = l.id)) END AS live_media,
                coalesce(p.updated_at, l.updated_at)::text AS seen
           FROM (SELECT namespace, slug, type, version, published_version, problem_id, lesson_id, item, built, children,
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
      // A lesson's quiz and hands-on problems, by the ids the publish wrote them to: their text as Learn shows it.
      const childIds = rows.flatMap((r) => (r.kept && r.namespace === "lesson" && isObject(r.children) ? Object.values(r.children ?? {}).filter((id) => typeof id === "string") : []));
      const kids =
        childIds.length === 0
          ? []
          : await tx.query<{ id: string; title: string; stem: string | null; editorial: string; text_language: string; translations: unknown; fit: LiveFit; media: unknown; seen: string }>(
              `SELECT q.id, q.title, q.question->>'stem' AS stem, q.editorial, q.text_language, q.translations, ${fitOf("q.question")} AS fit,
                      (SELECT ${LIVE_MEDIA} FROM content_media_uses u WHERE u.org_id = $1 AND u.problem_id = q.id) AS media, q.updated_at::text AS seen
                 FROM practice_problems q WHERE q.org_id = $1 AND q.id = ANY($2)`,
              [orgId, childIds],
            );
      const kid = new Map(kids.map((k) => [k.id, k]));
      const items = rows.map((r): LiveTextItem => {
        const built: Record<string, unknown> = {};
        if (isObject(r.values)) built.values = r.values;
        if (Array.isArray(r.shown)) built.tests = r.shown;
        if (isObject(r.stored)) built.storedTests = r.stored;
        if (Array.isArray(r.visuals)) built.visuals = r.visuals;
        if (isObject(r.pictures)) built.media = r.pictures;
        return {
          namespace: r.namespace,
          slug: r.slug,
          type: r.type,
          version: Number(r.version),
          publishedVersion: Number(r.published_version),
          item: r.kept ? r.item : null,
          built: r.kept ? built : null,
          values: r.kept && isObject(r.values) ? (r.values as Readonly<Record<string, unknown>>) : null,
          row:
            r.row_id === null || r.seen === null
              ? null
              : {
                  id: r.row_id,
                  text: r.text ?? "",
                  seen: r.seen,
                  textLanguage: (r.text_language ?? "en") as TextLanguage,
                  translations: r.translations ?? {},
                  fit: r.fit ?? null,
                  limits: r.limits ?? null,
                  seo: r.seo ?? null,
                  visuals: Array.isArray(r.live_visuals) ? (r.live_visuals as LiveVisual[]).map((v) => ({ ...v, bytes: Number(v.bytes), frames: Number(v.frames), itemVersion: Number(v.itemVersion) })) : [],
                  media: liveMedia(r.live_media),
                },
          children:
            r.kept && r.namespace === "lesson" && isObject(r.children)
              ? Object.entries(r.children ?? {}).flatMap(([slug, id]): LiveChild[] => {
                  const k = kid.get(id);
                  return k === undefined
                    ? []
                    : [{ slug, id, title: k.title, stem: k.stem ?? "", editorial: k.editorial, textLanguage: k.text_language as TextLanguage, translations: k.translations ?? {}, fit: k.fit, media: liveMedia(k.media), seen: k.seen }];
                })
              : [],
        };
      });
      const last = rows.at(-1);
      return { items, next: rows.length < limit || last === undefined ? null : { namespace: last.namespace, slug: last.slug } };
    }, move(orgId));
  }

  /**
   * Write a live problem's or lesson's text again (`text`, its editorial or
   * body; absent, as it is) and its texts in other languages (with a code
   * problem's question's `limits`, the row's search fields and its visuals,
   * when given; absent, as they are), in one transaction, only if the row is
   * as it was read (`seen`, its `updated_at`; absent, whatever it holds: a
   * publish that has just written it): re-projecting a live row (plan 142p,
   * plan H3, lane 3A), and a publish's dry runs. One write, so a second
   * guarded write never finds the row changed by the first (NEXT-UI, H2 note
   * a), and a text's `[[visual:<key>]]` markers are never written without
   * their rows (`visuals`: the owner's `content_visuals` made exactly these,
   * `VisualStore.replaceFor`, in the same transaction; a row it refuses
   * writes none of it). The translations are checked as every write of them
   * is (practice-store.ts, prep-store.ts): the strict overlays, never the
   * row's own language, and a problem's against its question (its options
   * one for each, its explanations on tests the learner is shown): one that
   * does not fit throws, and nothing is written (`liveTextRefusal`, with the
   * question read as `liveTexts` reads it, so a dry run names what this
   * refuses). Nothing else of the row changes. False when it changed since,
   * or is gone.
   */
  async setLiveText(
    orgId: OrgId,
    write: {
      readonly namespace: ContentNamespace;
      readonly id: string;
      /** Its `updated_at` as read; absent, written whatever it holds. */
      readonly seen?: string;
      readonly text?: string;
      /** Its texts in other languages in place of its own; absent, as they are. */
      readonly translations?: Translations<ProblemTextOverlay> | Translations<LessonTextOverlay>;
      /** A code problem's question's `limits` in place of its own (plan P35g: each language's time limit); absent, as they are. Nothing else of the question. */
      readonly limits?: CodeLimits;
      /** The row's search fields (migration 0090; null, none); absent, as they are. */
      readonly seo?: ContentSeo | null;
      /**
       * Its live visuals, exactly these, from the item's version (`content_visuals`, lane 3A), and the rows of `keep`
       * as they are (`VisualStore.replaceFor`); absent, as they are.
       */
      readonly visuals?: { readonly item: VisualFrom; readonly list: readonly VisualInput[]; readonly keep?: readonly string[] };
      /** Its published pictures' uses, exactly these (`content_media_uses`, plan P20b); absent, as they are. */
      readonly media?: { readonly item: MediaFrom; readonly list: readonly MediaUseInput[] };
    },
  ): Promise<boolean> {
    const lesson = write.namespace === "lesson";
    const stored = lesson
      ? storedTranslations(LESSON_TRANSLATIONS, write.translations as Translations<LessonTextOverlay>)
      : storedTranslations(PROBLEM_TRANSLATIONS, write.translations as Translations<ProblemTextOverlay>);
    const table = lesson ? "prep_lessons" : "practice_problems";
    const column = lesson ? "body" : "editorial";
    if (lesson && write.limits !== undefined) throw new Error(`prep_lessons ${write.id}: a lesson has no question to hold limits`);
    const seo = write.seo === undefined || write.seo === null ? null : JSON.stringify(contentSeo.parse(write.seo));
    // Only what the checks of what is written need of the question: its fit for texts in other languages, its
    // languages for limits; nothing of it for a write of the visuals alone (a publish's DSA problem without a dry run).
    const question =
      lesson || write.limits === undefined ? "NULL::text AS kind, NULL::jsonb AS languages, NULL::text AS language" : "question->>'kind' AS kind, question->'languages' AS languages, question->>'language' AS language";
    const fit = lesson || write.translations === undefined ? "NULL::jsonb" : fitOf("question");
    return this.#sql.transaction(async (tx) => {
      const [row] = await tx.query<{ fit: LiveFit | null; text_language: string; kind: string | null; languages: unknown; language: string | null }>(
        `SELECT ${fit} AS fit, text_language, ${question}
           FROM ${table} WHERE org_id = $1 AND id = $2 AND ($3::timestamptz IS NULL OR updated_at = $3::timestamptz) FOR UPDATE`,
        [orgId, write.id, write.seen ?? null],
      );
      if (row === undefined) return false;
      if (write.translations !== undefined) {
        const refused = liveTextRefusal({ namespace: write.namespace, textLanguage: row.text_language, fit: row.fit }, write.translations);
        if (refused !== null) throw new Error(`${table} ${write.id}: ${refused}`);
      }
      if (write.limits !== undefined) {
        // Checked as a question's are (core validate.ts), against the languages its question offers.
        if (row.kind !== "code") throw new Error(`${table} ${write.id}: limits on a question that is not code (${row.kind ?? "none"})`);
        const languages = Array.isArray(row.languages) ? row.languages.filter((l): l is string => typeof l === "string") : row.language === null ? [] : [row.language];
        const wrong = codeLimitsProblems(write.limits, languages, "limits");
        if (wrong.length > 0) throw new Error(`${table} ${write.id}: ${wrong.map((p) => `${p.path}: ${p.message}`).join("; ")}`);
      }
      // The rows first, in a savepoint of this transaction: one refused leaves the text as it was.
      if (write.visuals !== undefined) await new VisualStore(tx).replaceFor(tx, orgId, { kind: write.namespace, id: write.id }, write.visuals.item, write.visuals.list, new Date(), write.visuals.keep ?? []);
      if (write.media !== undefined) await new ContentMediaStore(tx).replaceUses(tx, orgId, { kind: write.namespace, id: write.id }, write.media.item, write.media.list);
      // Its visuals alone (a publish's new version without a dry run): the row is as it was, its `updated_at` too.
      if (write.text === undefined && write.translations === undefined && write.seo === undefined && write.limits === undefined) return true;
      const setLimits = write.limits === undefined ? "" : ", question = jsonb_set(question, '{limits}', $7::jsonb)";
      await tx.query(
        `UPDATE ${table} SET ${column} = COALESCE($3, ${column}), translations = COALESCE($4::jsonb, translations), seo = CASE WHEN $5::boolean THEN $6::jsonb ELSE seo END${setLimits}, updated_at = now()
          WHERE org_id = $1 AND id = $2`,
        [orgId, write.id, write.text ?? null, stored, write.seo !== undefined, seo, ...(write.limits === undefined ? [] : [JSON.stringify(write.limits)])],
      );
      return true;
    }, move(orgId));
  }

  /**
   * Every track, with its language, its texts in other languages and its
   * modules' (plan H3), and its `updated_at` as read: for writing their texts
   * in other languages again from the manifests (content-reproject.ts).
   */
  async liveTracks(orgId: OrgId): Promise<readonly LiveTrack[]> {
    return this.#sql.transaction(async (tx) => {
      const tracks = await tx.query<{ id: string; slug: string; title: string; description: string; text_language: string; translations: unknown; seen: string }>(
        `SELECT id, slug, title, description, text_language, translations, updated_at::text AS seen FROM prep_tracks WHERE org_id = $1 ORDER BY position, slug`,
        [orgId],
      );
      const modules = await tx.query<{ id: string; track_id: string; title: string; translations: unknown }>(
        `SELECT id, track_id, title, translations FROM prep_modules WHERE org_id = $1 ORDER BY track_id, position`,
        [orgId],
      );
      return tracks.map((t) => ({
        id: t.id,
        slug: t.slug,
        title: t.title,
        description: t.description,
        textLanguage: t.text_language as TextLanguage,
        translations: t.translations ?? {},
        seen: t.seen,
        modules: modules.filter((m) => m.track_id === t.id).map((m) => ({ id: m.id, title: m.title, translations: m.translations ?? {} })),
      }));
    }, move(orgId));
  }

  /**
   * Put a track's texts in other languages (absent: as they are), and its
   * modules' (by the module's id; a module not named keeps its own), only if the track is as it was read
   * (`seen`): publishing saves a track whole and gives its modules new ids, and
   * moves its `updated_at`. Checked as prep-store.ts checks them: the strict
   * overlays, never the track's own language. Nothing else changes. False when
   * it changed since.
   */
  async setTrackTexts(
    orgId: OrgId,
    write: { readonly id: string; readonly seen: string; readonly translations?: Translations<TrackTextOverlay>; readonly modules: readonly { readonly id: string; readonly translations: Translations<ModuleTextOverlay> }[] },
  ): Promise<boolean> {
    // Absent: the track's own stay as they are.
    const track = storedTranslations(TRACK_TRANSLATIONS, write.translations);
    const modules = write.modules.map((m) => ({ id: m.id, json: storedTranslations(MODULE_TRANSLATIONS, m.translations) }));
    return this.#sql.transaction(async (tx) => {
      const [row] = await tx.query<{ text_language: string }>(`SELECT text_language FROM prep_tracks WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz FOR UPDATE`, [
        orgId,
        write.id,
        write.seen,
      ]);
      if (row === undefined) return false;
      const own = row.text_language;
      if (Object.hasOwn(write.translations ?? {}, own) || write.modules.some((m) => Object.hasOwn(m.translations, own))) throw new Error(`prep_tracks ${write.id}: a text in the track's own language (${own})`);
      for (const m of modules) await tx.query(`UPDATE prep_modules SET translations = $4::jsonb WHERE org_id = $1 AND track_id = $2 AND id = $3`, [orgId, write.id, m.id, m.json]);
      await tx.query(`UPDATE prep_tracks SET translations = COALESCE($3::jsonb, translations), updated_at = now() WHERE org_id = $1 AND id = $2`, [orgId, write.id, track]);
      return true;
    }, move(orgId));
  }

  // --- a page's search fields (migration 0090) ------------------------------------------------------

  /**
   * Put a published row's search fields (`seo`, or null for none), as publishing writes the item it published there
   * (content-uploads.ts SiteWriter) and re-projecting writes them again: a problem's `practice_problems.seo`, a
   * lesson's `prep_lessons.seo`. Checked as `contentSeo` (throws, nothing written, when it does not fit). Written only
   * where it differs, and nothing else of the row changes, its `updated_at` neither: the row's own write (the publish)
   * moved it just before. False when the organisation has no such row.
   */
  async setSeo(orgId: OrgId, write: { readonly namespace: ContentNamespace; readonly id: string; readonly seo: ContentSeo | null }): Promise<boolean> {
    const seo = write.seo === null ? null : JSON.stringify(contentSeo.parse(write.seo));
    const table = write.namespace === "lesson" ? "prep_lessons" : "practice_problems";
    return this.#sql.transaction(async (tx) => {
      const found = await tx.query<{ id: string }>(`SELECT id FROM ${table} WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, write.id]);
      if (found.length === 0) return false;
      await tx.query(`UPDATE ${table} SET seo = $3::jsonb WHERE org_id = $1 AND id = $2 AND seo IS DISTINCT FROM $3::jsonb`, [orgId, write.id, seo]);
      return true;
    }, staff(orgId));
  }

  /**
   * The search fields of the problems or lessons of these slugs that the scope may read (a learner's: the published
   * ones, by row-level security), by slug: for the learner API to serve with each page (lane 2C). A slug with none, or
   * none the scope may read, is not in the map.
   */
  async pageSeo(scope: PracticeScope, namespace: ContentNamespace, slugs: readonly string[]): Promise<ReadonlyMap<string, ContentSeo>> {
    const out = new Map<string, ContentSeo>();
    if (slugs.length === 0) return out;
    const table = namespace === "lesson" ? "prep_lessons" : "practice_problems";
    const settings: TransactionSettings = {
      "parikshaa.org_id": scope.orgId,
      "parikshaa.actor": scope.actor,
      "parikshaa.attempt_id": "",
      "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
    };
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ slug: string; seo: unknown }>(`SELECT slug, seo FROM ${table} WHERE org_id = $1 AND slug = ANY($2) AND seo IS NOT NULL`, [scope.orgId, [...new Set(slugs)]]);
      for (const r of rows) {
        const seo = seoOf(r.seo);
        if (seo !== null) out.set(r.slug, seo);
      }
      return out;
    }, settings);
  }

  /**
   * The manifests the organisation's uploads brought, the latest of each
   * bundle and only one the bundle's checks took (no bundle problem), newest
   * first: where a track's and its modules' texts in other languages come from
   * when the live rows are written again (content-reproject.ts, plan H3).
   */
  async latestManifests(orgId: OrgId): Promise<readonly unknown[]> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ manifest: unknown }>(
        `SELECT manifest FROM (
           SELECT DISTINCT ON (bundle_id) bundle_id, manifest, created_at FROM content_uploads
            WHERE org_id = $1 AND problems = '[]'::jsonb
            ORDER BY bundle_id, created_at DESC) latest
          ORDER BY created_at DESC, bundle_id`,
        [orgId],
      );
      return rows.map((r) => r.manifest);
    }, move(orgId));
  }

  // --- the console's content manager (TP1 L6: plans P17, P26) ----------------------------------

  /**
   * Every kept item, a page at a time, newest change first (keyset `updated_at`, `namespace`, `slug`), filtered on the
   * row's own columns only: its type, its state, a language it lacks, a few letters of its title or slug. Never reads
   * `item` or `built` (an item can be large; map-console.md §3.5).
   */
  async catalog(orgId: OrgId, filter: CatalogFilter): Promise<CatalogPage> {
    const limit = Math.min(Math.max(1, Math.floor(filter.limit)), 100);
    const where = ["org_id = $1"];
    const args: unknown[] = [orgId];
    const arg = (value: unknown) => {
      args.push(value);
      return `$${args.length}`;
    };
    if (filter.types !== undefined) where.push(`type = ANY(${arg([...filter.types])})`);
    if (filter.state === "draft") where.push("state = 'draft' AND published_version IS NULL");
    else if (filter.state === "changed") where.push("state = 'draft' AND published_version IS NOT NULL");
    else if (filter.state === "published") where.push("state = 'published'");
    if (filter.lacking !== undefined) where.push(`NOT (${arg(filter.lacking)} = ANY(languages))`);
    const q = filter.q?.trim() ?? "";
    if (q !== "") {
      const like = arg(`%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
      where.push(`(title ILIKE ${like} OR slug ILIKE ${like})`);
    }
    const after = filter.after === undefined || filter.after === null ? null : catalogCursor(filter.after);
    if (after !== null) {
      const at = arg(after.at);
      where.push(`(updated_at < ${at}::timestamptz OR (updated_at = ${at}::timestamptz AND (namespace, slug) > (${arg(after.namespace)}, ${arg(after.slug)})))`);
    }
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<CatalogDbRow>(
        `SELECT namespace, slug, type, title, version, hash, state, published_version, languages, updated_at, updated_at::text AS at
           FROM content_items WHERE ${where.join(" AND ")}
          ORDER BY updated_at DESC, namespace, slug LIMIT ${arg(limit + 1)}`,
        args,
      );
      const page = rows.slice(0, limit);
      const last = page[page.length - 1];
      return {
        items: page.map(toCatalogRow),
        next: rows.length > limit && last !== undefined ? Buffer.from(JSON.stringify([last.at, last.namespace, last.slug])).toString("base64url") : null,
      };
    }, staff(orgId));
  }

  /** How many kept items there are of each type in each state (`catalog`'s), and how many lack a language. */
  async summary(orgId: OrgId, lacking: string): Promise<CatalogSummary> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ type: ContentType; state: CatalogState; n: number | string }>(
        `SELECT type, CASE WHEN state = 'published' THEN 'published' WHEN published_version IS NULL THEN 'draft' ELSE 'changed' END AS state, count(*) AS n
           FROM content_items WHERE org_id = $1 GROUP BY 1, 2 ORDER BY 1, 2`,
        [orgId],
      );
      const missing = await tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM content_items WHERE org_id = $1 AND NOT ($2 = ANY(languages))`, [orgId, lacking]);
      return { counts: rows.map((r) => ({ type: r.type, state: r.state, n: Number(r.n) })), lacking: Number(missing[0]?.n ?? 0) };
    }, staff(orgId));
  }

  /**
   * One kept item for its page: the item (its latest version, as `item()`), its languages, and its slug's latest report,
   * whichever upload or editor save made it (a save that failed its checks included), so its page shows what the last
   * try found. Null when nothing is kept under the slug.
   */
  async detail(orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<CatalogDetail | null> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<ItemRow & { languages: string[] }>(`SELECT ${ITEM_COLUMNS}, languages FROM content_items WHERE org_id = $1 AND namespace = $2 AND slug = $3`, [
        orgId,
        namespace,
        slug,
      ]);
      const row = rows[0];
      if (row === undefined) return null;
      const reports = await tx.query<{
        upload_id: string;
        version: number;
        hash: string;
        status: UploadItemStatus;
        problems: GateProblem[];
        warnings: string[];
        checked_at: string | Date | null;
      }>(
        `SELECT i.upload_id, i.version, i.hash, i.status, i.problems, i.warnings, i.checked_at
           FROM content_upload_items i JOIN content_uploads u ON u.org_id = i.org_id AND u.id = i.upload_id
          WHERE i.org_id = $1 AND i.namespace = $2 AND i.slug = $3
          ORDER BY u.created_at DESC, i.upload_id DESC LIMIT 1`,
        [orgId, namespace, slug],
      );
      const r = reports[0];
      const manifest = await tx.query<{ manifest: unknown }>(`SELECT manifest FROM content_uploads WHERE org_id = $1 AND id = $2`, [orgId, row.upload_id]);
      return {
        ...toItem(row),
        languages: row.languages ?? [],
        manifest: manifest[0]?.manifest ?? null,
        report:
          r === undefined
            ? null
            : {
                uploadId: r.upload_id,
                version: Number(r.version),
                hash: r.hash,
                status: r.status,
                problems: r.problems,
                warnings: r.warnings,
                checkedAt: isoOrNull(r.checked_at),
              },
      };
    }, staff(orgId));
  }
}

/** `ContentStore.catalog`'s state of an item: never published, live as it is, or a draft newer than what is live. */
export type CatalogState = "draft" | "published" | "changed";

export interface CatalogFilter {
  readonly types?: readonly ContentType[];
  readonly state?: CatalogState;
  /** Only items without this language (their own or a translation): `hi-Latn`, "Hinglish missing". */
  readonly lacking?: string;
  /** A few letters of the title or the slug. */
  readonly q?: string;
  /** The last page's `next`. */
  readonly after?: string | null;
  /** 1-100. */
  readonly limit: number;
}

export interface CatalogRow {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: ContentType;
  readonly title: string;
  readonly state: CatalogState;
  /** Its own language first, then its translations (migration 0079). */
  readonly languages: readonly string[];
  readonly version: number;
  readonly hash: string;
  readonly publishedVersion: number | null;
  readonly updatedAt: string;
}

export interface CatalogPage {
  readonly items: readonly CatalogRow[];
  /** For the next page, or null at the end. */
  readonly next: string | null;
}

export interface CatalogSummary {
  readonly counts: readonly { readonly type: ContentType; readonly state: CatalogState; readonly n: number }[];
  /** Items without the language asked about. */
  readonly lacking: number;
}

export interface CatalogDetail extends ContentItem {
  readonly languages: readonly string[];
  /** The manifest of the upload this version came from (its licence, originality, tracks): an editor's save carries them on. */
  readonly manifest: unknown;
  /** The slug's latest report: the upload or editor save that last brought it, whether or not it was kept. */
  readonly report: {
    readonly uploadId: string;
    readonly version: number;
    readonly hash: string;
    readonly status: UploadItemStatus;
    readonly problems: readonly GateProblem[];
    readonly warnings: readonly string[];
    readonly checkedAt: string | null;
  } | null;
}

/** A catalog page's `next`, read back; refused as InvalidCursor when it is not one this store made. */
export class InvalidCursor extends Error {
  constructor() {
    super("That page cursor is not one this list gave");
    this.name = "InvalidCursor";
  }
}

function catalogCursor(value: string): { readonly at: string; readonly namespace: ContentNamespace; readonly slug: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  } catch {
    throw new InvalidCursor();
  }
  if (!Array.isArray(parsed) || parsed.length !== 3) throw new InvalidCursor();
  const [at, namespace, slug] = parsed as unknown[];
  if (typeof at !== "string" || Number.isNaN(Date.parse(at)) || (namespace !== "problem" && namespace !== "lesson") || typeof slug !== "string" || slug.length > 200) throw new InvalidCursor();
  return { at, namespace, slug };
}

interface CatalogDbRow {
  namespace: ContentNamespace;
  slug: string;
  type: ContentType;
  title: string;
  version: number;
  hash: string;
  state: "draft" | "published";
  published_version: number | null;
  languages: string[] | null;
  updated_at: string | Date;
  at: string;
}

const toCatalogRow = (r: CatalogDbRow): CatalogRow => ({
  namespace: r.namespace,
  slug: r.slug,
  type: r.type,
  title: r.title,
  state: r.state === "published" ? "published" : r.published_version === null ? "draft" : "changed",
  languages: r.languages ?? [],
  version: Number(r.version),
  hash: r.hash,
  publishedVersion: r.published_version === null ? null : Number(r.published_version),
  updatedAt: iso(r.updated_at),
});

/** The strict schemas every write of a row's texts in other languages is checked with (practice-store.ts, prep-store.ts). */
const PROBLEM_TRANSLATIONS = translationsOf(problemTextOverlay);
const LESSON_TRANSLATIONS = translationsOf(lessonTextOverlay);
const TRACK_TRANSLATIONS = translationsOf(trackTextOverlay);
const MODULE_TRANSLATIONS = translationsOf(moduleTextOverlay);

/**
 * What of a live problem's question its texts in other languages must fit (practice-store.ts `checkFit`): the ids of
 * the tests the learner is shown, and an MCQ's number of options (0 for any other question).
 */
export interface LiveFit {
  readonly shown: readonly string[];
  readonly options: number;
}

/**
 * SQL for the `LiveFit` of a problem's question (`q`, a jsonb expression), read as `checkFit` reads the question: a
 * code question's `tests`, else its stored tests' `samples`, each one not hidden; an MCQ's `options`. Only ids and a
 * count leave the database, never a test. One definition for the read (`liveTexts`, so a dry run names what a write
 * would refuse) and the write (`setLiveText`).
 */
const fitOf = (q: string) => `jsonb_build_object(
  'shown', CASE WHEN ${q}->>'kind' = 'code'
           THEN (SELECT coalesce(jsonb_agg(t->'id' ORDER BY n), '[]'::jsonb)
                   FROM jsonb_array_elements(CASE WHEN jsonb_typeof(${q}->'tests') = 'array' THEN ${q}->'tests'
                                                  WHEN jsonb_typeof(${q}->'storedTests'->'samples') = 'array' THEN ${q}->'storedTests'->'samples'
                                                  ELSE '[]'::jsonb END) WITH ORDINALITY AS x(t, n)
                  WHERE t->'hidden' IS DISTINCT FROM 'true'::jsonb)
           ELSE '[]'::jsonb END,
  'options', CASE WHEN ${q}->>'kind' = 'mcq' AND jsonb_typeof(${q}->'options') = 'array' THEN jsonb_array_length(${q}->'options') ELSE 0 END)`;

/**
 * Why `ContentStore.setLiveText` refuses a live row these texts in other languages, as every write of them is checked
 * (practice-store.ts, prep-store.ts): the strict overlays; never the row's own language; and a problem's (`fit`, as
 * `liveTexts` reads it; null for a lesson) against its question: an explanation only on a test the learner is shown,
 * an MCQ's options one for each. Null when it takes them. For a dry run to name the rows a write would refuse
 * (content-reproject.ts): a staff edit to a question in the console (P10 does not lock it yet).
 */
export function liveTextRefusal(
  row: { readonly namespace: ContentNamespace; readonly textLanguage: string; readonly fit: LiveFit | null },
  translations: Translations<ProblemTextOverlay> | Translations<LessonTextOverlay>,
): string | null {
  const parsed = (row.namespace === "lesson" ? LESSON_TRANSLATIONS : PROBLEM_TRANSLATIONS).safeParse(translations);
  if (!parsed.success) return `translations: ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`;
  if (Object.hasOwn(translations, row.textLanguage)) return `a text in its own language (${row.textLanguage})`;
  if (row.fit === null) return null;
  const shown = new Set(row.fit.shown);
  for (const [lang, text] of Object.entries(translations as Translations<ProblemTextOverlay>)) {
    if (text === undefined) continue;
    for (const test of Object.keys(text.tests ?? {})) if (!shown.has(test)) return `translations.${lang}.tests.${test}: not a test the learner is shown`;
    if (text.options !== undefined && text.options.length !== row.fit.options) return `translations.${lang}.options: ${text.options.length} of them, the question has ${row.fit.options}`;
  }
  return null;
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
  /**
   * What of the published version's built its text needs, when its item is the one kept (else null): an MCQ's
   * `values`; a DSA or SQL problem's visible `tests` without their input and output (but a traced one's), or its
   * `storedTests` (the reference, with the samples); a DSA problem's traced dry runs (`visuals`, lane 3A); its pictures
   * in the library, by key (`media`, plan P18). Never a hidden test.
   */
  readonly built: Readonly<Record<string, unknown>> | null;
  /** An MCQ's solver values for its default set, kept with its built; null for any other item. */
  readonly values: Readonly<Record<string, unknown>> | null;
  /**
   * The practice problem (DSA, SQL, MCQ) or lesson it was written to: its id, its editorial or body (empty when the
   * item is not the one kept), its language and texts in other languages, what of its question they must fit (a
   * problem's, when its item is the one kept; else null), a problem's question's limits and the row's search fields,
   * and its `updated_at` as read, for a guarded write. Null when the row is gone.
   */
  readonly row: {
    readonly id: string;
    readonly text: string;
    readonly seen: string;
    readonly textLanguage: TextLanguage;
    readonly translations: unknown;
    readonly fit: LiveFit | null;
    /** A problem's question's `limits` as read (null for a lesson, or a question without them), when its item is the one kept. */
    readonly limits: unknown;
    /** Its search fields as read (migration 0090), when its item is the one kept; null for none. */
    readonly seo: unknown;
    /** Its live visuals as `content_visuals` holds them (lane 3A), by key, without their docs, when its item is the one kept. */
    readonly visuals: readonly LiveVisual[];
    /** Its pictures' uses as `content_media_uses` holds them (plan P20b), by key, when its item is the one kept. */
    readonly media: readonly LiveMediaUse[];
  } | null;
  /** A lesson's quiz and hands-on problems whose rows are there, when its item is the one kept; none for the rest. */
  readonly children: readonly LiveChild[];
}

/** A live visual as `ContentStore.liveTexts` reads it: what publishing wrote of it (`VisualInput`), its doc by its hash alone. */
export interface LiveVisual {
  readonly key: string;
  readonly kind: StoredVisualKind;
  readonly source: VisualSource;
  readonly lockedWith: VisualLock;
  readonly alt: VisualAlt;
  readonly size: VisualSize;
  readonly hash: string;
  readonly bytes: number;
  readonly frames: number;
  readonly itemSlug: string;
  readonly itemVersion: number;
}

/** A lesson's quiz or hands-on problem as Learn shows it (`LiveTextItem.children`): its own text, and the rest as read. */
export interface LiveChild {
  /** Its slug, as the lesson's item's `children` names it. */
  readonly slug: string;
  readonly id: string;
  readonly title: string;
  /** Its question's stem. */
  readonly stem: string;
  readonly editorial: string;
  readonly textLanguage: TextLanguage;
  readonly translations: unknown;
  /** What of its question its texts in other languages must fit. */
  readonly fit: LiveFit;
  /** Its pictures' uses (plan P20b), by key. */
  readonly media: readonly LiveMediaUse[];
  readonly seen: string;
}

/** A picture's use as `ContentStore.liveTexts` reads it: what publishing wrote of it (`MediaUseInput`), and the item and version it is from. */
export interface LiveMediaUse {
  readonly key: string;
  readonly sha256: string;
  readonly lockedWith: MediaLock;
  readonly tier: MediaTier;
  readonly alt: MediaText;
  readonly caption: MediaText;
  readonly itemSlug: string;
  readonly itemVersion: number;
}

/** A row's picture uses, as a list in key order (`liveTexts`). */
const LIVE_MEDIA = `coalesce(jsonb_agg(jsonb_build_object('key', u.ref_key, 'sha256', u.sha256, 'lockedWith', u.locked_with, 'tier', u.tier, 'alt', u.alt,
                                                'caption', u.caption, 'itemSlug', u.item_slug, 'itemVersion', u.item_version) ORDER BY u.ref_key), '[]'::jsonb)`;

const liveMedia = (value: unknown): LiveMediaUse[] =>
  Array.isArray(value) ? (value as LiveMediaUse[]).map((u) => ({ ...u, caption: u.caption ?? {}, itemVersion: Number(u.itemVersion) })) : [];

/** A track and its modules, their texts in other languages as read (`ContentStore.liveTracks`). */
export interface LiveTrack {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly textLanguage: TextLanguage;
  readonly translations: unknown;
  readonly seen: string;
  readonly modules: readonly { readonly id: string; readonly title: string; readonly translations: unknown }[];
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
