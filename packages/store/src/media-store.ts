import { createHash } from "node:crypto";
import type { OrgId } from "@parikshaa/core";
import type { BlobStore } from "./blobs.js";
import type { ContentAuthor, ContentNamespace } from "./content-store.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";

/**
 * Pictures in Learn content: the library and where published items show
 * them (migration 0082; plan P11; docs/learn/launch/F3-media.md §3.4 with
 * F3-A1, A2, A4, A7, A11, A12, A15; plan D1 for the library's own columns).
 *
 * A picture is kept once per organisation, by the SHA-256 of the bytes served
 * (the 1600 px WebP the encoder made, content-media-encode.ts), with an 800 px
 * copy when it is larger than that. Its bytes go to a bucket (`learn-media`,
 * through `BlobStore`) under `<org>/<sha256>.webp` and `<org>/<sha256>-800.webp`,
 * or, with no bucket (development, CI), into the row. Every read and write
 * runs as the organisation's staff, except `open` and `signed`, which go
 * through the two functions the migration gives the app role: the API calls
 * them for a learner, `open` without a signature, `signed` only after it has
 * checked one.
 *
 * Release bookkeeping: a picture is "used" while a published item shows it
 * (`content_media_uses`) or an item's current version names it
 * (`content_items.media`). When its last use goes, `released_at` is set, and
 * `sweep` deletes it 30 days later; a use coming back clears it.
 */

/** A picture's name: the SHA-256 of its bytes, lowercase hex. */
export const MEDIA_SHA256 = /^[0-9a-f]{64}$/;

/** The largest picture served, in bytes (plan O12, F3-A15: 600 KB). */
export const MEDIA_MAX_BYTES = 614_400;

/** The long side of the large rendition, and of the small one (F3-A15). */
export const MEDIA_LARGE_SIDE = 1600;
export const MEDIA_SMALL_SIDE = 800;

/** Whose use it is: a problem's (its statement or editorial, or its lesson's lock) or a lesson's. */
export interface MediaOwner {
  readonly kind: ContentNamespace;
  /** The practice_problems or prep_lessons id. */
  readonly id: string;
}

/**
 * Which lock opens a use (F3-A1, A2): a problem's statement (open when the
 * problem is published and public), its editorial, or a lesson (a lesson's own
 * pictures, and those of its quiz and hands-on problems). A lesson's use can
 * only be `lesson`; the database refuses any other pairing.
 */
export type MediaLock = "statement" | "editorial" | "lesson";
export type MediaTier = "public" | "premium";

/** Text per language: `{"en": "...", "hi-Latn": "..."}`. */
export type MediaText = Readonly<Partial<Record<"en" | "hi-Latn", string>>>;

/** One rendition as the encoder made it. */
export interface MediaRendition {
  readonly width: number;
  readonly height: number;
  readonly bytes: Uint8Array;
}

/** A picture to keep, as the encoder made it. */
export interface NewContentMedia {
  /** SHA-256 of the file as uploaded. */
  readonly sourceSha256: string;
  /** The encoder's settings version. */
  readonly pipeline: number;
  /** The 1600 px rendition (or smaller, never upscaled). */
  readonly large: MediaRendition;
  /** The 800 px rendition, only when the large one is over 800 px on its long side. */
  readonly small: MediaRendition | null;
  /** The library's name for it: the first file name. */
  readonly name: string;
  readonly defaultAlt?: MediaText;
  /** The upload it came with; absent when it was added in the console. */
  readonly firstUploadId?: string;
  readonly by: ContentAuthor;
}

/** A picture in the library, without its bytes. */
export interface ContentMediaRecord {
  readonly sha256: string;
  readonly sourceSha256: string;
  readonly pipeline: number;
  readonly mime: "image/webp";
  readonly width: number;
  readonly height: number;
  readonly bytes: number;
  readonly small: { readonly sha256: string; readonly width: number; readonly height: number; readonly bytes: number } | null;
  /** In the bucket, or in the row (no bucket). */
  readonly stored: "bucket" | "inline";
  readonly name: string;
  readonly defaultAlt: MediaText;
  readonly firstUploadId: string | null;
  readonly createdBy: ContentAuthor;
  readonly createdAt: string;
  /** When its last use went; null while something uses it. */
  readonly releasedAt: string | null;
  readonly retired: { readonly at: string; readonly by: ContentAuthor } | null;
  readonly blocked: { readonly at: string; readonly approvalId: string | null } | null;
}

/** A library row with how much uses it. */
export interface ContentMediaLibraryEntry extends ContentMediaRecord {
  /** Published uses. */
  readonly uses: number;
  /** Items whose current version (draft or published) names it. */
  readonly items: number;
}

/** One use as publishing writes it. */
export interface MediaUseInput {
  /** `[[img:<key>]]`, or `stem-1`..`stem-4` for an MCQ's images: `^[a-z0-9-]{1,40}$`, once per owner. */
  readonly key: string;
  readonly sha256: string;
  readonly lockedWith: MediaLock;
  readonly tier: MediaTier;
  readonly alt: MediaText;
  readonly caption?: MediaText;
}

/** The content item and version the uses were published from. */
export interface MediaFrom {
  readonly slug: string;
  readonly version: number;
}

export interface MediaUse {
  readonly id: string;
  readonly owner: MediaOwner;
  readonly key: string;
  readonly sha256: string;
  readonly lockedWith: MediaLock;
  readonly tier: MediaTier;
  readonly alt: MediaText;
  readonly caption: MediaText;
  readonly item: MediaFrom;
  readonly hidden: { readonly at: string; readonly by: ContentAuthor; readonly reason: string | null } | null;
  readonly updatedAt: string;
}

/** What `replaceUses` did, by key. */
export interface MediaUsesReplace {
  readonly written: readonly string[];
  readonly removed: readonly string[];
  readonly unchanged: readonly string[];
}

/** One rendition to serve: the hash its bytes must have, and where they are. */
export interface MediaServed {
  readonly sha256: string;
  readonly mime: "image/webp";
  /** The bucket's key, or null when the bytes are `inline`. */
  readonly objectKey: string | null;
  /** The bytes, when there is no bucket; already checked against `sha256`. */
  readonly inline: Buffer | null;
}

/** A picture something uses cannot be removed. */
export class MediaInUse extends Error {
  constructor(
    readonly sha256: string,
    readonly uses: number,
    readonly items: number,
  ) {
    super(`The picture ${sha256} is still used (${uses} published, ${items} current versions): take it out of them first`);
    this.name = "MediaInUse";
  }
}

const staff = (orgId: OrgId): TransactionSettings => ({ "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

/** The owner's column. Chosen from this map, never from input. */
const OWNER_COLUMN: Readonly<Record<ContentNamespace, "problem_id" | "lesson_id">> = { problem: "problem_id", lesson: "lesson_id" };

const KEY = /^[a-z0-9-]{1,40}$/;
const sha256Of = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const iso = (value: string | Date) => new Date(value).toISOString();
const toBuffer = (value: Buffer | Uint8Array): Buffer => (Buffer.isBuffer(value) ? value : Buffer.from(value));

/** The bucket's keys for a picture (the migration's CHECKs say the same). */
export const mediaObjectKey = (orgId: string, sha256: string, small = false): string => `${orgId}/${sha256}${small ? "-800" : ""}.webp`;

/** One lock per picture, taken by whatever puts, moves or deletes its objects. */
const pictureLock = (tx: SqlExecutor, orgId: string, sha256: string) => tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`content-media:${orgId}/${sha256}`]);

const RECORD_COLUMNS = `sha256, source_sha256, pipeline, mime, width, height, bytes, small_sha256, small_width, small_height, small_bytes,
  (object_key IS NOT NULL) AS in_bucket, name, default_alt, first_upload_id, created_by_id, created_by_name, created_at, released_at,
  retired_at, retired_by_id, retired_by_name, blocked_at, blocked_approval_id`;

interface RecordRow {
  sha256: string;
  source_sha256: string;
  pipeline: number;
  mime: "image/webp";
  width: number;
  height: number;
  bytes: number;
  small_sha256: string | null;
  small_width: number | null;
  small_height: number | null;
  small_bytes: number | null;
  in_bucket: boolean;
  name: string;
  default_alt: MediaText;
  first_upload_id: string | null;
  created_by_id: string;
  created_by_name: string;
  created_at: string | Date;
  released_at: string | Date | null;
  retired_at: string | Date | null;
  retired_by_id: string | null;
  retired_by_name: string | null;
  blocked_at: string | Date | null;
  blocked_approval_id: string | null;
}

function recordOf(row: RecordRow): ContentMediaRecord {
  return {
    sha256: row.sha256,
    sourceSha256: row.source_sha256,
    pipeline: Number(row.pipeline),
    mime: row.mime,
    width: Number(row.width),
    height: Number(row.height),
    bytes: Number(row.bytes),
    small: row.small_sha256 === null ? null : { sha256: row.small_sha256, width: Number(row.small_width), height: Number(row.small_height), bytes: Number(row.small_bytes) },
    stored: row.in_bucket ? "bucket" : "inline",
    name: row.name,
    defaultAlt: row.default_alt,
    firstUploadId: row.first_upload_id,
    createdBy: { id: row.created_by_id, name: row.created_by_name },
    createdAt: iso(row.created_at),
    releasedAt: row.released_at === null ? null : iso(row.released_at),
    retired: row.retired_at === null ? null : { at: iso(row.retired_at), by: { id: row.retired_by_id!, name: row.retired_by_name! } },
    blocked: row.blocked_at === null ? null : { at: iso(row.blocked_at), approvalId: row.blocked_approval_id },
  };
}

const USE_COLUMNS = `id, problem_id, lesson_id, ref_key, sha256, locked_with, tier, alt, caption, item_slug, item_version,
  hidden_at, hidden_by_id, hidden_by_name, hidden_reason, updated_at`;

interface UseRow {
  id: string;
  problem_id: string | null;
  lesson_id: string | null;
  ref_key: string;
  sha256: string;
  locked_with: MediaLock;
  tier: MediaTier;
  alt: MediaText;
  caption: MediaText;
  item_slug: string;
  item_version: number;
  hidden_at: string | Date | null;
  hidden_by_id: string | null;
  hidden_by_name: string | null;
  hidden_reason: string | null;
  updated_at: string | Date;
}

function useOf(row: UseRow): MediaUse {
  return {
    id: row.id,
    owner: row.problem_id !== null ? { kind: "problem", id: row.problem_id } : { kind: "lesson", id: row.lesson_id! },
    key: row.ref_key,
    sha256: row.sha256,
    lockedWith: row.locked_with,
    tier: row.tier,
    alt: row.alt,
    caption: row.caption,
    item: { slug: row.item_slug, version: Number(row.item_version) },
    hidden: row.hidden_at === null ? null : { at: iso(row.hidden_at), by: { id: row.hidden_by_id!, name: row.hidden_by_name! }, reason: row.hidden_reason },
    updatedAt: iso(row.updated_at),
  };
}

/** Whether a picture is used: shown by a published item, or named by an item's current version. */
const USED = (m: string) =>
  `(EXISTS (SELECT 1 FROM content_media_uses u WHERE u.org_id = ${m}.org_id AND u.sha256 = ${m}.sha256)
    OR EXISTS (SELECT 1 FROM content_items i WHERE i.org_id = ${m}.org_id AND i.media @> ARRAY[${m}.sha256]::char(64)[]))`;

/** Library keyset cursor: `<created_at ISO>|<sha256>`. */
/**
 * A library page's cursor: `created_at` to the microsecond, as Postgres keeps it (a JS Date would cut it to the
 * millisecond and skip rows made later in the same millisecond), then the hash.
 */
const CURSOR_AT = `to_char(m.created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS cursor_at`;
const CURSOR = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{6}Z)\|([0-9a-f]{64})$/;

export class ContentMediaStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** The picture an upload of these source bytes made with this pipeline, if the library has it: a hit skips the encode. */
  async bySource(orgId: OrgId, sourceSha256: string, pipeline: number): Promise<ContentMediaRecord | null> {
    if (!MEDIA_SHA256.test(sourceSha256)) return null;
    const rows = await this.#sql.transaction(
      (tx) => tx.query<RecordRow>(`SELECT ${RECORD_COLUMNS} FROM content_media WHERE org_id = $1 AND source_sha256 = $2 AND pipeline = $3`, [orgId, sourceSha256, pipeline]),
      staff(orgId),
    );
    return rows[0] === undefined ? null : recordOf(rows[0]);
  }

  /** A picture of the library by its hash, or null. */
  async get(orgId: OrgId, sha256: string): Promise<ContentMediaRecord | null> {
    if (!MEDIA_SHA256.test(sha256)) return null;
    const rows = await this.#sql.transaction((tx) => tx.query<RecordRow>(`SELECT ${RECORD_COLUMNS} FROM content_media WHERE org_id = $1 AND sha256 = $2`, [orgId, sha256]), staff(orgId));
    return rows[0] === undefined ? null : recordOf(rows[0]);
  }

  /**
   * Keep a picture: its objects in the bucket first, then its row, so a row
   * never names a missing object (an object without a row is what the trash
   * and a reconcile clear). With no bucket (`blobs` null) the bytes go in the
   * row. The same picture again (by its hash, or by its source and pipeline)
   * adds nothing and returns the one kept, its 30-day grace begun again, so a
   * sweep cannot take it while the upload that found it goes on.
   */
  async add(orgId: OrgId, input: NewContentMedia, blobs: BlobStore | null): Promise<{ readonly record: ContentMediaRecord; readonly created: boolean }> {
    const large = toBuffer(input.large.bytes);
    const small = input.small === null ? null : toBuffer(input.small.bytes);
    if (!MEDIA_SHA256.test(input.sourceSha256)) throw new Error("A picture's source hash is 64 lowercase hex characters");
    if (large.length === 0 || large.length > MEDIA_MAX_BYTES || (small !== null && (small.length === 0 || small.length > MEDIA_MAX_BYTES))) {
      throw new Error(`A picture can be at most ${MEDIA_MAX_BYTES} bytes`);
    }
    const sha256 = sha256Of(large);
    const smallSha = small === null ? null : sha256Of(small);
    const name = input.name.trim().slice(0, 200) || sha256;

    return this.#sql.transaction(async (tx) => {
      await pictureLock(tx, orgId, sha256);
      const found = await tx.query<RecordRow>(
        `UPDATE content_media SET released_at = CASE WHEN released_at IS NULL THEN NULL ELSE $4::timestamptz END
          WHERE org_id = $1 AND (sha256 = $2 OR (source_sha256 = $3 AND pipeline = $5))
          RETURNING ${RECORD_COLUMNS}`,
        [orgId, sha256, input.sourceSha256, new Date(), input.pipeline],
      );
      if (found[0] !== undefined) return { record: recordOf(found[0]), created: false };
      if (blobs !== null) {
        await blobs.put(mediaObjectKey(orgId, sha256), large);
        if (small !== null) await blobs.put(mediaObjectKey(orgId, sha256, true), small);
      }
      const inBucket = blobs !== null;
      const rows = await tx.query<RecordRow>(
        `INSERT INTO content_media (org_id, sha256, source_sha256, pipeline, mime, width, height, bytes, object_key, inline_bytes,
                                    small_sha256, small_width, small_height, small_bytes, small_object_key, small_inline_bytes,
                                    name, default_alt, first_upload_id, created_by_id, created_by_name)
         VALUES ($1, $2, $3, $4, 'image/webp', $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
         RETURNING ${RECORD_COLUMNS}`,
        [
          orgId,
          sha256,
          input.sourceSha256,
          input.pipeline,
          input.large.width,
          input.large.height,
          large.length,
          inBucket ? mediaObjectKey(orgId, sha256) : null,
          inBucket ? null : large,
          smallSha,
          input.small?.width ?? null,
          input.small?.height ?? null,
          small?.length ?? null,
          inBucket && small !== null ? mediaObjectKey(orgId, sha256, true) : null,
          inBucket || small === null ? null : small,
          name,
          JSON.stringify(input.defaultAlt ?? {}),
          input.firstUploadId ?? null,
          input.by.id,
          input.by.name,
        ],
      );
      return { record: recordOf(rows[0]!), created: true };
    }, staff(orgId));
  }

  /**
   * The pictures an item's current version names (`content_items.media`),
   * set when a draft is kept (the upload's `finishItem`): in `tx`, the
   * caller's transaction, as staff. False when the organisation has no such
   * item. The pictures it no longer names, and those it now names, have their
   * release bookkeeping done.
   */
  async setItemMedia(tx: SqlExecutor, orgId: OrgId, namespace: ContentNamespace, slug: string, shas: readonly string[], at: Date = new Date()): Promise<boolean> {
    const wanted = [...new Set(shas)].sort();
    const bad = wanted.find((s) => !MEDIA_SHA256.test(s));
    if (bad !== undefined) throw new Error(`"${bad}" is not a picture's hash`);
    return tx.transaction(async (scoped) => {
      const before = await scoped.query<{ media: string[] }>(`SELECT media FROM content_items WHERE org_id = $1 AND namespace = $2 AND slug = $3 FOR UPDATE`, [orgId, namespace, slug]);
      if (before[0] === undefined) return false;
      await scoped.query(`UPDATE content_items SET media = $4::char(64)[] WHERE org_id = $1 AND namespace = $2 AND slug = $3`, [orgId, namespace, slug, wanted]);
      await this.#release(scoped, orgId, [...before[0].media, ...wanted], at);
      return true;
    }, staff(orgId));
  }

  /**
   * Make the owner's published uses exactly `uses`, from `item`: a new key
   * added, a changed one written in place (its id and hidden state kept), a
   * key the set no longer has removed. Runs in `tx`, the publish's
   * transaction (F3-A3), so a failure leaves the previous version's uses as
   * they were. Every picture named must be in the library and not taken
   * down; a key twice is refused before anything is written.
   */
  async replaceUses(tx: SqlExecutor, orgId: OrgId, owner: MediaOwner, item: MediaFrom, uses: readonly MediaUseInput[], at: Date = new Date()): Promise<MediaUsesReplace> {
    const keys = uses.map((u) => u.key);
    const twice = keys.find((k, i) => keys.indexOf(k) !== i);
    if (twice !== undefined) throw new Error(`Picture "${twice}" is given twice for one ${owner.kind}`);
    const badKey = keys.find((k) => !KEY.test(k));
    if (badKey !== undefined) throw new Error(`Picture key "${badKey}" is not a picture key (a-z, 0-9 and -, at most 40)`);
    const badSha = uses.find((u) => !MEDIA_SHA256.test(u.sha256));
    if (badSha !== undefined) throw new Error(`Picture "${badSha.key}" names no picture's hash`);
    if (owner.kind === "lesson") {
      const wrong = uses.find((u) => u.lockedWith !== "lesson");
      if (wrong !== undefined) throw new Error(`A lesson's picture opens with the lesson, not "${wrong.lockedWith}" (${wrong.key})`);
    }
    const column = OWNER_COLUMN[owner.kind];

    return tx.transaction(async (scoped) => {
      const shas = [...new Set(uses.map((u) => u.sha256))];
      const usable = await scoped.query<{ sha256: string }>(`SELECT sha256 FROM content_media WHERE org_id = $1 AND sha256 = ANY($2::char(64)[]) AND blocked_at IS NULL`, [orgId, shas]);
      const known = new Set(usable.map((r) => r.sha256));
      const missing = uses.find((u) => !known.has(u.sha256));
      if (missing !== undefined) throw new Error(`Picture "${missing.key}" (${missing.sha256}) is not in the library, or was taken down`);

      const removed = await scoped.query<{ ref_key: string; sha256: string }>(
        `DELETE FROM content_media_uses WHERE org_id = $1 AND ${column} = $2 AND ref_key <> ALL($3::text[]) RETURNING ref_key, sha256`,
        [orgId, owner.id, keys],
      );
      const before = await scoped.query<{ sha256: string }>(`SELECT sha256 FROM content_media_uses WHERE org_id = $1 AND ${column} = $2`, [orgId, owner.id]);
      const rows = uses.map((u) => ({ id: this.#newId(), key: u.key, sha256: u.sha256, locked_with: u.lockedWith, tier: u.tier, alt: u.alt, caption: u.caption ?? {} }));
      const written =
        rows.length === 0
          ? []
          : await scoped.query<{ ref_key: string }>(
              `INSERT INTO content_media_uses AS u (org_id, id, problem_id, lesson_id, ref_key, sha256, locked_with, tier, alt, caption, item_slug, item_version, updated_at)
               SELECT $1, n.id, $2, $3, n.key, n.sha256, n.locked_with, n.tier, n.alt, n.caption, $4, $5, $6
                 FROM jsonb_to_recordset($7::jsonb) AS n(id text, key text, sha256 text, locked_with text, tier text, alt jsonb, caption jsonb)
               ON CONFLICT (org_id, ${column}, ref_key) DO UPDATE
                  SET sha256 = EXCLUDED.sha256, locked_with = EXCLUDED.locked_with, tier = EXCLUDED.tier, alt = EXCLUDED.alt, caption = EXCLUDED.caption,
                      item_slug = EXCLUDED.item_slug, item_version = EXCLUDED.item_version, updated_at = EXCLUDED.updated_at
                WHERE (u.sha256, u.locked_with, u.tier, u.alt, u.caption, u.item_slug, u.item_version)
                      IS DISTINCT FROM
                      (EXCLUDED.sha256, EXCLUDED.locked_with, EXCLUDED.tier, EXCLUDED.alt, EXCLUDED.caption, EXCLUDED.item_slug, EXCLUDED.item_version)
               RETURNING ref_key`,
              [orgId, owner.kind === "problem" ? owner.id : null, owner.kind === "lesson" ? owner.id : null, item.slug, item.version, at, JSON.stringify(rows)],
            );
      await this.#release(scoped, orgId, [...removed.map((r) => r.sha256), ...before.map((r) => r.sha256), ...shas], at);
      const changed = new Set(written.map((r) => r.ref_key));
      return {
        written: keys.filter((k) => changed.has(k)),
        removed: removed.map((r) => r.ref_key).sort(),
        unchanged: keys.filter((k) => !changed.has(k)),
      };
    }, staff(orgId));
  }

  /** Set `released_at` from whether each picture is still used: NULL when it is, else when it stopped (kept if already set). */
  async #release(tx: SqlExecutor, orgId: OrgId, shas: readonly string[], at: Date): Promise<void> {
    const list = [...new Set(shas)];
    if (list.length === 0) return;
    await tx.query(
      `UPDATE content_media m
          SET released_at = CASE WHEN ${USED("m")} THEN NULL ELSE coalesce(m.released_at, $3::timestamptz) END
        WHERE m.org_id = $1 AND m.sha256 = ANY($2::char(64)[])
          AND (m.released_at IS NULL) IS DISTINCT FROM ${USED("m")}`,
      [orgId, list, at],
    );
  }

  /** The owner's published uses, hidden ones too, by key. */
  async usesFor(orgId: OrgId, owner: MediaOwner): Promise<readonly MediaUse[]> {
    const rows = await this.#sql.transaction(
      (tx) => tx.query<UseRow>(`SELECT ${USE_COLUMNS} FROM content_media_uses WHERE org_id = $1 AND ${OWNER_COLUMN[owner.kind]} = $2 ORDER BY ref_key`, [orgId, owner.id]),
      staff(orgId),
    );
    return rows.map(useOf);
  }

  /**
   * The library, newest first, `limit` (1–100) at a time; `after` is the
   * last page's `next`. `query` matches the name (case-insensitive) or the
   * start of the hash.
   */
  async library(orgId: OrgId, options: { readonly query?: string; readonly after?: string; readonly limit?: number } = {}): Promise<{ readonly entries: readonly ContentMediaLibraryEntry[]; readonly next: string | null }> {
    const limit = Math.min(100, Math.max(1, Math.floor(options.limit ?? 50)));
    const cursor = CURSOR.exec(options.after ?? "");
    const after = cursor !== null && !Number.isNaN(Date.parse(cursor[1]!)) ? { at: cursor[1]!, sha: cursor[2]! } : null;
    const query = (options.query ?? "").trim().toLowerCase();
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<RecordRow & { uses: number; items: number; cursor_at: string }>(
          `SELECT ${RECORD_COLUMNS}, ${CURSOR_AT},
                  (SELECT count(*)::int FROM content_media_uses u WHERE u.org_id = m.org_id AND u.sha256 = m.sha256) AS uses,
                  (SELECT count(*)::int FROM content_items i WHERE i.org_id = m.org_id AND i.media @> ARRAY[m.sha256]::char(64)[]) AS items
             FROM content_media m
            WHERE m.org_id = $1
              AND ($2::timestamptz IS NULL OR (m.created_at, m.sha256) < ($2::timestamptz, $3::char(64)))
              AND ($4 = '' OR position($4 in lower(m.name)) > 0 OR m.sha256 LIKE $4 || '%')
            ORDER BY m.created_at DESC, m.sha256 DESC
            LIMIT $5`,
          [orgId, after?.at ?? null, after?.sha ?? null, query.replace(/[%_\\]/g, ""), limit + 1],
        ),
      staff(orgId),
    );
    const page = rows.slice(0, limit);
    const entries = page.map((r) => ({ ...recordOf(r), uses: Number(r.uses), items: Number(r.items) }));
    const last = page[page.length - 1];
    return { entries, next: rows.length > limit && last !== undefined ? `${last.cursor_at}|${last.sha256}` : null };
  }

  /** One picture with where it is shown and which current versions name it; null when the library has none. */
  async detail(
    orgId: OrgId,
    sha256: string,
  ): Promise<{ readonly record: ContentMediaRecord; readonly uses: readonly MediaUse[]; readonly items: readonly { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number; readonly state: "draft" | "published" }[] } | null> {
    if (!MEDIA_SHA256.test(sha256)) return null;
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<RecordRow>(`SELECT ${RECORD_COLUMNS} FROM content_media WHERE org_id = $1 AND sha256 = $2`, [orgId, sha256]);
      if (rows[0] === undefined) return null;
      const uses = await tx.query<UseRow>(`SELECT ${USE_COLUMNS} FROM content_media_uses WHERE org_id = $1 AND sha256 = $2 ORDER BY item_slug, ref_key`, [orgId, sha256]);
      const items = await tx.query<{ namespace: ContentNamespace; slug: string; version: number; state: "draft" | "published" }>(
        `SELECT namespace, slug, version, state FROM content_items WHERE org_id = $1 AND media @> ARRAY[$2]::char(64)[] ORDER BY namespace, slug`,
        [orgId, sha256],
      );
      return { record: recordOf(rows[0]), uses: uses.map(useOf), items: items.map((i) => ({ ...i, version: Number(i.version) })) };
    }, staff(orgId));
  }

  /**
   * Hide a published use (learners get its alt text) or show it again.
   * Hiding says who and, if given, why (at most 300 characters); showing
   * clears both. Null when the organisation has no such use. Showing a use of
   * a picture taken down is refused: it stays hidden.
   */
  async setHidden(orgId: OrgId, useId: string, hidden: boolean, by: ContentAuthor, reason: string | null = null, at: Date = new Date()): Promise<MediaUse | null> {
    const why = reason === null || reason.trim() === "" ? null : reason.trim().slice(0, 300);
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<UseRow>(
          `UPDATE content_media_uses u
              SET hidden_at = $3, hidden_by_id = $4, hidden_by_name = $5, hidden_reason = $6
            WHERE u.org_id = $1 AND u.id = $2
              AND ($3::timestamptz IS NOT NULL OR NOT EXISTS (SELECT 1 FROM content_media m WHERE m.org_id = u.org_id AND m.sha256 = u.sha256 AND m.blocked_at IS NOT NULL))
            RETURNING ${USE_COLUMNS}`,
          hidden ? [orgId, useId, at, by.id, by.name, why] : [orgId, useId, null, null, null, null],
        ),
      staff(orgId),
    );
    return rows[0] === undefined ? null : useOf(rows[0]);
  }

  /** Give a picture another name in the library, or another default alt (the picker's prefill). Null when there is none. */
  async rename(orgId: OrgId, sha256: string, change: { readonly name?: string; readonly defaultAlt?: MediaText }): Promise<ContentMediaRecord | null> {
    const name = change.name === undefined ? null : change.name.trim();
    if (name !== null && (name.length < 1 || name.length > 200)) throw new Error("A picture's name is 1 to 200 characters");
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<RecordRow>(
          `UPDATE content_media SET name = coalesce($3, name), default_alt = coalesce($4::jsonb, default_alt)
            WHERE org_id = $1 AND sha256 = $2 RETURNING ${RECORD_COLUMNS}`,
          [orgId, sha256, name, change.defaultAlt === undefined ? null : JSON.stringify(change.defaultAlt)],
        ),
      staff(orgId),
    );
    return rows[0] === undefined ? null : recordOf(rows[0]);
  }

  /** Retire a picture (what uses it keeps it; nothing new may name it, M10) or bring it back. Null when there is none. */
  async retire(orgId: OrgId, sha256: string, retired: boolean, by: ContentAuthor, at: Date = new Date()): Promise<ContentMediaRecord | null> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<RecordRow>(
          `UPDATE content_media SET retired_at = $3, retired_by_id = $4, retired_by_name = $5 WHERE org_id = $1 AND sha256 = $2 RETURNING ${RECORD_COLUMNS}`,
          retired ? [orgId, sha256, at, by.id, by.name] : [orgId, sha256, null, null, null],
        ),
      staff(orgId),
    );
    return rows[0] === undefined ? null : recordOf(rows[0]);
  }

  /**
   * Take a picture down (F3-A7; the two-person approval is the caller's,
   * plan P33): served to no one from now, every use hidden, and its source on
   * the blocklist so the same file cannot come back in an upload. Null when
   * the library has no such picture. Purging the CDN is the caller's.
   */
  async block(orgId: OrgId, sha256: string, by: ContentAuthor, options: { readonly approvalId?: string; readonly reason?: string } = {}, at: Date = new Date()): Promise<ContentMediaRecord | null> {
    const reason = options.reason === undefined || options.reason.trim() === "" ? null : options.reason.trim().slice(0, 300);
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<RecordRow>(
        `UPDATE content_media SET blocked_at = coalesce(blocked_at, $3), blocked_approval_id = coalesce(blocked_approval_id, $4)
          WHERE org_id = $1 AND sha256 = $2 RETURNING ${RECORD_COLUMNS}`,
        [orgId, sha256, at, options.approvalId ?? null],
      );
      if (rows[0] === undefined) return null;
      await tx.query(
        `INSERT INTO content_media_blocklist (org_id, source_sha256, approval_id, reason, blocked_by_id, blocked_by_name, blocked_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (org_id, source_sha256) DO NOTHING`,
        [orgId, rows[0].source_sha256, options.approvalId ?? null, reason, by.id, by.name, at],
      );
      await tx.query(
        `UPDATE content_media_uses SET hidden_at = $3, hidden_by_id = $4, hidden_by_name = $5, hidden_reason = $6
          WHERE org_id = $1 AND sha256 = $2 AND hidden_at IS NULL`,
        [orgId, sha256, at, by.id, by.name, reason ?? "Taken down"],
      );
      return recordOf(rows[0]);
    }, staff(orgId));
  }

  /** Whether a file with this source hash was taken down (M2b): when and why, or null. */
  async blockedSource(orgId: OrgId, sourceSha256: string): Promise<{ readonly at: string; readonly reason: string | null } | null> {
    if (!MEDIA_SHA256.test(sourceSha256)) return null;
    const rows = await this.#sql.transaction(
      (tx) => tx.query<{ blocked_at: string | Date; reason: string | null }>(`SELECT blocked_at, reason FROM content_media_blocklist WHERE org_id = $1 AND source_sha256 = $2`, [orgId, sourceSha256]),
      staff(orgId),
    );
    return rows[0] === undefined ? null : { at: iso(rows[0].blocked_at), reason: rows[0].reason };
  }

  /**
   * Delete a picture nothing uses: its objects go to the trash (the bucket
   * is emptied by `emptyTrash`), its row now. False when there is none;
   * `MediaInUse` while a published item shows it or a current version names it.
   */
  async remove(orgId: OrgId, sha256: string): Promise<boolean> {
    if (!MEDIA_SHA256.test(sha256)) return false;
    return this.#sql.transaction(async (tx) => {
      await pictureLock(tx, orgId, sha256);
      const rows = await tx.query<{ object_key: string | null; small_object_key: string | null; uses: number; items: number }>(
        `SELECT object_key, small_object_key,
                (SELECT count(*)::int FROM content_media_uses u WHERE u.org_id = m.org_id AND u.sha256 = m.sha256) AS uses,
                (SELECT count(*)::int FROM content_items i WHERE i.org_id = m.org_id AND i.media @> ARRAY[m.sha256]::char(64)[]) AS items
           FROM content_media m WHERE m.org_id = $1 AND m.sha256 = $2 FOR UPDATE`,
        [orgId, sha256],
      );
      const row = rows[0];
      if (row === undefined) return false;
      if (Number(row.uses) > 0 || Number(row.items) > 0) throw new MediaInUse(sha256, Number(row.uses), Number(row.items));
      await this.#trash(tx, orgId, [row.object_key, row.small_object_key]);
      await tx.query(`DELETE FROM content_media WHERE org_id = $1 AND sha256 = $2`, [orgId, sha256]);
      return true;
    }, staff(orgId));
  }

  async #trash(tx: SqlExecutor, orgId: OrgId, keys: readonly (string | null)[]): Promise<void> {
    const list = keys.filter((k): k is string => k !== null);
    if (list.length === 0) return;
    await tx.query(`INSERT INTO content_media_trash (org_id, object_key) SELECT $1, unnest($2::text[]) ON CONFLICT DO NOTHING`, [orgId, list]);
  }

  /**
   * Delete the pictures released more than `graceDays` ago that nothing uses
   * again (rechecked in the transaction, row by row, under the picture's
   * lock): their objects to the trash, their rows gone. Returns their hashes.
   * A picture a draft or a published version holds is never taken.
   */
  async sweep(orgId: OrgId, now: Date = new Date(), graceDays = 30): Promise<readonly string[]> {
    const before = new Date(now.getTime() - graceDays * 86_400_000);
    const due = await this.#sql.transaction(
      (tx) => tx.query<{ sha256: string }>(`SELECT sha256 FROM content_media WHERE org_id = $1 AND released_at < $2 ORDER BY released_at LIMIT 500`, [orgId, before]),
      staff(orgId),
    );
    const swept: string[] = [];
    for (const { sha256 } of due) {
      const gone = await this.#sql.transaction(async (tx) => {
        await pictureLock(tx, orgId, sha256);
        const rows = await tx.query<{ object_key: string | null; small_object_key: string | null }>(
          `DELETE FROM content_media m WHERE m.org_id = $1 AND m.sha256 = $2 AND m.released_at < $3 AND NOT ${USED("m")}
           RETURNING object_key, small_object_key`,
          [orgId, sha256, before],
        );
        if (rows[0] === undefined) return false;
        await this.#trash(tx, orgId, [rows[0].object_key, rows[0].small_object_key]);
        return true;
      }, staff(orgId));
      if (gone) swept.push(sha256);
    }
    return swept;
  }

  /**
   * Delete the trash's objects from the bucket, at most `limit` (F3-A12): each
   * only after rechecking, under the picture's lock, that no library row has
   * that key (the same picture may have come back). Returns the keys deleted.
   */
  async emptyTrash(orgId: OrgId, blobs: BlobStore, limit = 100): Promise<readonly string[]> {
    const keys = await this.#sql.transaction(
      (tx) => tx.query<{ object_key: string }>(`SELECT object_key FROM content_media_trash WHERE org_id = $1 ORDER BY trashed_at, object_key LIMIT $2`, [orgId, limit]),
      staff(orgId),
    );
    const deleted: string[] = [];
    for (const { object_key: key } of keys) {
      const sha = /([0-9a-f]{64})(?:-800)?\.webp$/.exec(key)?.[1] ?? key;
      const done = await this.#sql.transaction(async (tx) => {
        await pictureLock(tx, orgId, sha);
        const kept = await tx.query(`SELECT 1 FROM content_media WHERE org_id = $1 AND (object_key = $2 OR small_object_key = $2)`, [orgId, key]);
        if (kept.length === 0) await blobs.remove([key]);
        await tx.query(`DELETE FROM content_media_trash WHERE org_id = $1 AND object_key = $2`, [orgId, key]);
        return kept.length === 0;
      }, staff(orgId));
      if (done) deleted.push(key);
    }
    return deleted;
  }

  /**
   * Move pictures kept in their rows (no bucket then) to the bucket, at most
   * `limit`: objects put, then the row says where. Returns their hashes.
   */
  async moveToBlobs(orgId: OrgId, blobs: BlobStore, limit = 100): Promise<readonly string[]> {
    const due = await this.#sql.transaction(
      (tx) => tx.query<{ sha256: string }>(`SELECT sha256 FROM content_media WHERE org_id = $1 AND inline_bytes IS NOT NULL ORDER BY created_at LIMIT $2`, [orgId, limit]),
      staff(orgId),
    );
    const moved: string[] = [];
    for (const { sha256 } of due) {
      const done = await this.#sql.transaction(async (tx) => {
        await pictureLock(tx, orgId, sha256);
        const rows = await tx.query<{ inline_bytes: Buffer | Uint8Array | null; small_inline_bytes: Buffer | Uint8Array | null }>(
          `SELECT inline_bytes, small_inline_bytes FROM content_media WHERE org_id = $1 AND sha256 = $2 FOR UPDATE`,
          [orgId, sha256],
        );
        const row = rows[0];
        if (row?.inline_bytes == null) return false;
        await blobs.put(mediaObjectKey(orgId, sha256), toBuffer(row.inline_bytes));
        if (row.small_inline_bytes !== null) await blobs.put(mediaObjectKey(orgId, sha256, true), toBuffer(row.small_inline_bytes));
        await tx.query(
          `UPDATE content_media SET object_key = $3, inline_bytes = NULL,
                  small_object_key = CASE WHEN small_sha256 IS NULL THEN NULL ELSE $4 END, small_inline_bytes = NULL
            WHERE org_id = $1 AND sha256 = $2`,
          [orgId, sha256, mediaObjectKey(orgId, sha256), mediaObjectKey(orgId, sha256, true)],
        );
        return true;
      }, staff(orgId));
      if (done) moved.push(sha256);
    }
    return moved;
  }

  /**
   * An open picture, for anyone (F3-A1, A2): the statement of a published,
   * public problem that is not a lesson's, a use not hidden, a picture not
   * taken down. Null otherwise. `small` asks for the 800 px rendition.
   */
  async open(sha256: string, small = false): Promise<MediaServed | null> {
    return this.#serve(`content_media_open`, sha256, small);
  }

  /** Any picture not taken down: only after the caller has checked a signature it minted behind the text's lock. */
  async signed(sha256: string, small = false): Promise<MediaServed | null> {
    return this.#serve(`content_media_signed`, sha256, small);
  }

  async #serve(fn: "content_media_open" | "content_media_signed", sha256: string, small: boolean): Promise<MediaServed | null> {
    if (!MEDIA_SHA256.test(sha256)) return null;
    const rows = await this.#sql.query<{ sha256: string; mime: "image/webp"; object_key: string | null; inline_bytes: Buffer | Uint8Array | null }>(
      `SELECT sha256, mime, object_key, inline_bytes FROM ${fn}($1, $2)`,
      [sha256, small],
    );
    const row = rows[0];
    if (row === undefined) return null;
    const inline = row.inline_bytes === null ? null : toBuffer(row.inline_bytes);
    // F3-A4: bytes that are not what their name says are never served.
    if (inline !== null && sha256Of(inline) !== row.sha256) return null;
    return { sha256: row.sha256, mime: row.mime, objectKey: row.object_key, inline };
  }
}

/** Whether bytes read from the bucket are what the key says (F3-A4): the caller checks after every read. */
export const mediaBytesMatch = (expectedSha256: string, bytes: Uint8Array): boolean => sha256Of(bytes) === expectedSha256;
