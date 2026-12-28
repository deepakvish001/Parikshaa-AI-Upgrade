import type { OrgId } from "@parikshaa/core";
import type { ContentAuthor, ContentNamespace } from "./content-store.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";

/**
 * The live visuals of published problems and lessons (migration 0081; plan
 * P12; docs/learn/launch/F2-dryrun.md §3.5 with F2-A1 and F2-A3).
 *
 * Publishing an item writes its visuals here, in the publish's own
 * transaction (`replaceFor` takes the caller's executor): a visual that cannot
 * be written refuses the publish, and the previous version stays live. Every
 * read and write runs as the organisation's staff. The table has no learner
 * policy: a learner's visual goes through the API, which checks the
 * editorial's or the lesson's lock first and then reads it here.
 */

/** Whose visual it is: a problem's (its editorial's, or its statement's scene) or a lesson's. */
export interface VisualOwner {
  readonly kind: ContentNamespace;
  /** The practice_problems or prep_lessons id. */
  readonly id: string;
}

/**
 * What the item called the visual: the row's `kind` column. Not the doc's own
 * kind (`VisualKind` in `@parikshaa/core/browser`, which the guard checks):
 * this list also has `table`, a one-frame doc made from a table's data, whose
 * doc is drawn as a grid, and `scene` (migration 0121), the interactive picture
 * under a statement, a doc of its own (`parikshaa.visual/scene@1`,
 * `@parikshaa/core/scene`). Check a row against this list, never against core's.
 */
export type StoredVisualKind = "dry-run" | "array" | "grid" | "tree" | "graph" | "table" | "scene";
export const STORED_VISUAL_KINDS: readonly StoredVisualKind[] = ["dry-run", "array", "grid", "tree", "graph", "table", "scene"];

/** trace: built from the reference solution's run. authored: written by hand. */
export type VisualSource = "trace" | "authored";

/**
 * Which lock opens it (F2-A1): a problem's visual opens with its editorial, a
 * lesson's with the lesson. `statement`: a problem's scene, which comes with
 * its statement (0121). The database refuses any other pairing.
 */
export type VisualLock = "editorial" | "lesson" | "statement";

/** The alt text in the item's languages; at least one. */
export type VisualAlt = Readonly<Partial<Record<"en" | "hi-Latn", string>>>;

/** The stage's size in its own units, so a page keeps room for it before the doc comes. */
export interface VisualSize {
  readonly w: number;
  readonly h: number;
}

/** One visual as publishing writes it. */
export interface VisualInput {
  /** `[[visual:<key>]]`: `^[a-z0-9-]{1,40}$`, once per owner. */
  readonly key: string;
  readonly kind: StoredVisualKind;
  readonly source: VisualSource;
  readonly lockedWith: VisualLock;
  readonly alt: VisualAlt;
  readonly size: VisualSize;
  /** The built doc (`parikshaa.visual/frames@1`; a scene's `scene@1`), checked at the gate. */
  readonly doc: unknown;
  /** SHA-256 of the canonical doc, lowercase hex. */
  readonly hash: string;
  /** The canonical doc's size: 2 to 262,144. */
  readonly bytes: number;
  /** 1 to 20; a scene's longest list, 1 to 40. */
  readonly frames: number;
}

/** The content item and version the visuals were published from (not a drawn cell: that is core's `VisualItem`). */
export interface VisualFrom {
  readonly slug: string;
  readonly version: number;
}

/** Staff hid a visual: learners get its alt text only, until staff show it again. */
export interface VisualHidden {
  readonly at: string;
  readonly by: ContentAuthor;
  readonly reason: string | null;
}

/** A live visual without its doc. */
export interface VisualSummary {
  readonly id: string;
  readonly owner: VisualOwner;
  readonly key: string;
  readonly kind: StoredVisualKind;
  readonly source: VisualSource;
  readonly lockedWith: VisualLock;
  readonly alt: VisualAlt;
  readonly size: VisualSize;
  readonly hash: string;
  readonly bytes: number;
  readonly frames: number;
  readonly item: VisualFrom;
  readonly hidden: VisualHidden | null;
  readonly updatedAt: string;
}

export interface VisualWithDoc extends VisualSummary {
  readonly doc: unknown;
}

/** What `replaceFor` did, by key: written (new or changed), removed (gone from the new set), unchanged. */
export interface VisualReplace {
  readonly written: readonly string[];
  readonly removed: readonly string[];
  readonly unchanged: readonly string[];
}

/** The same settings as ContentStore's, so a publish transaction opened by either takes the other's steps. */
const staff = (orgId: OrgId): TransactionSettings => ({ "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });

/** The owner's column. Chosen from this map, never from input. */
const OWNER_COLUMN: Readonly<Record<ContentNamespace, "problem_id" | "lesson_id">> = { problem: "problem_id", lesson: "lesson_id" };

const KEY = /^[a-z0-9-]{1,40}$/;

const SUMMARY_COLUMNS = `id, problem_id, lesson_id, visual_key, kind, source, locked_with, alt, size, hash, bytes, frames, item_slug, item_version,
       hidden_at, hidden_by_id, hidden_by_name, hidden_reason, updated_at`;

interface SummaryRow {
  id: string;
  problem_id: string | null;
  lesson_id: string | null;
  visual_key: string;
  kind: StoredVisualKind;
  source: VisualSource;
  locked_with: VisualLock;
  alt: VisualAlt;
  size: VisualSize;
  hash: string;
  bytes: number;
  frames: number;
  item_slug: string;
  item_version: number;
  hidden_at: string | Date | null;
  hidden_by_id: string | null;
  hidden_by_name: string | null;
  hidden_reason: string | null;
  updated_at: string | Date;
}

const iso = (value: string | Date) => new Date(value).toISOString();

function summaryOf(row: SummaryRow): VisualSummary {
  return {
    id: row.id,
    owner: row.problem_id !== null ? { kind: "problem", id: row.problem_id } : { kind: "lesson", id: row.lesson_id! },
    key: row.visual_key,
    kind: row.kind,
    source: row.source,
    lockedWith: row.locked_with,
    alt: row.alt,
    size: row.size,
    hash: row.hash,
    bytes: Number(row.bytes),
    frames: Number(row.frames),
    item: { slug: row.item_slug, version: Number(row.item_version) },
    hidden: row.hidden_at === null ? null : { at: iso(row.hidden_at), by: { id: row.hidden_by_id!, name: row.hidden_by_name! }, reason: row.hidden_reason },
    updatedAt: iso(row.updated_at),
  };
}

export class VisualStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /**
   * Make the owner's live visuals exactly `visuals`, from `item`: a new key is
   * added, a changed one written in place (its id and hidden state kept), and
   * a key the set no longer has is removed. A visual that has not changed is
   * not written again, so publishing the same content twice writes nothing.
   *
   * Runs in `tx`, the publish's transaction (a savepoint inside it, as the
   * organisation's staff): if anything fails, the error goes back to the
   * caller, whose transaction then writes none of the publish. Given the
   * store's own executor, it is a transaction of its own. A key twice in
   * `visuals` is refused before anything is written.
   *
   * `keep`: keys whose rows stay as they are, doc and all, though `visuals`
   * does not give them (re-projecting a live row whose doc is no longer built
   * for what its item holds now: content-reproject.ts). Not in the result.
   */
  async replaceFor(tx: SqlExecutor, orgId: OrgId, owner: VisualOwner, item: VisualFrom, visuals: readonly VisualInput[], at: Date = new Date(), keep: readonly string[] = []): Promise<VisualReplace> {
    const keys = visuals.map((v) => v.key);
    const twice = keys.find((k, i) => keys.indexOf(k) !== i);
    if (twice !== undefined) throw new Error(`Visual "${twice}" is given twice for one ${owner.kind}`);
    const both = keep.find((k) => keys.includes(k));
    if (both !== undefined) throw new Error(`Visual "${both}" is both given and kept for one ${owner.kind}`);
    const badKey = keys.find((k) => !KEY.test(k));
    if (badKey !== undefined) throw new Error(`Visual key "${badKey}" is not a visual id (a-z, 0-9 and -, at most 40)`);
    const column = OWNER_COLUMN[owner.kind];

    return tx.transaction(async (scoped) => {
      const removed = await scoped.query<{ visual_key: string }>(
        `DELETE FROM content_visuals WHERE org_id = $1 AND ${column} = $2 AND visual_key <> ALL($3::text[]) RETURNING visual_key`,
        [orgId, owner.id, [...keys, ...keep]],
      );
      const rows = visuals.map((v) => ({
        id: this.#newId(),
        key: v.key,
        locked_with: v.lockedWith,
        kind: v.kind,
        source: v.source,
        alt: v.alt,
        size: v.size,
        doc: v.doc,
        hash: v.hash,
        bytes: v.bytes,
        frames: v.frames,
      }));
      const written =
        rows.length === 0
          ? []
          : await scoped.query<{ visual_key: string }>(
              `INSERT INTO content_visuals AS v (org_id, id, problem_id, lesson_id, visual_key, locked_with, kind, source, alt, size, doc, hash, bytes, frames,
                                                 item_slug, item_version, updated_at)
               SELECT $1, n.id, $2, $3, n.key, n.locked_with, n.kind, n.source, n.alt, n.size, n.doc, n.hash, n.bytes, n.frames, $4, $5, $6
                 FROM jsonb_to_recordset($7::jsonb)
                   AS n(id text, key text, locked_with text, kind text, source text, alt jsonb, size jsonb, doc jsonb, hash text, bytes integer, frames integer)
               ON CONFLICT (org_id, ${column}, visual_key) DO UPDATE
                  SET locked_with = EXCLUDED.locked_with, kind = EXCLUDED.kind, source = EXCLUDED.source, alt = EXCLUDED.alt, size = EXCLUDED.size,
                      doc = EXCLUDED.doc, hash = EXCLUDED.hash, bytes = EXCLUDED.bytes, frames = EXCLUDED.frames,
                      item_slug = EXCLUDED.item_slug, item_version = EXCLUDED.item_version, updated_at = EXCLUDED.updated_at
                WHERE (v.locked_with, v.kind, v.source, v.alt, v.size, v.hash, v.bytes, v.frames, v.item_slug, v.item_version, v.doc)
                      IS DISTINCT FROM
                      (EXCLUDED.locked_with, EXCLUDED.kind, EXCLUDED.source, EXCLUDED.alt, EXCLUDED.size, EXCLUDED.hash, EXCLUDED.bytes, EXCLUDED.frames,
                       EXCLUDED.item_slug, EXCLUDED.item_version, EXCLUDED.doc)
               RETURNING visual_key`,
              [orgId, owner.kind === "problem" ? owner.id : null, owner.kind === "lesson" ? owner.id : null, item.slug, item.version, at, JSON.stringify(rows)],
            );
      const changed = new Set(written.map((r) => r.visual_key));
      return {
        written: keys.filter((k) => changed.has(k)),
        removed: removed.map((r) => r.visual_key).sort(),
        unchanged: keys.filter((k) => !changed.has(k)),
      };
    }, staff(orgId));
  }

  /** The owner's live visuals, hidden ones too (with when and why), by key: no doc. */
  async listFor(orgId: OrgId, owner: VisualOwner): Promise<readonly VisualSummary[]> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<SummaryRow>(`SELECT ${SUMMARY_COLUMNS} FROM content_visuals WHERE org_id = $1 AND ${OWNER_COLUMN[owner.kind]} = $2 ORDER BY visual_key`, [
          orgId,
          owner.id,
        ]),
      staff(orgId),
    );
    return rows.map(summaryOf);
  }

  /**
   * One live visual with its doc, or null. A hidden one is null unless
   * `withHidden` (staff's preview): what a learner route serves is never a
   * visual staff took down.
   */
  async one(orgId: OrgId, owner: VisualOwner, key: string, options: { readonly withHidden?: boolean } = {}): Promise<VisualWithDoc | null> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<SummaryRow & { doc: unknown }>(
          `SELECT ${SUMMARY_COLUMNS}, doc FROM content_visuals
            WHERE org_id = $1 AND ${OWNER_COLUMN[owner.kind]} = $2 AND visual_key = $3 AND ($4 OR hidden_at IS NULL)`,
          [orgId, owner.id, key, options.withHidden === true],
        ),
      staff(orgId),
    );
    const row = rows[0];
    return row === undefined ? null : { ...summaryOf(row), doc: row.doc };
  }

  /**
   * Hide a live visual (learners get its alt text only) or show it again.
   * Hiding says who and, if given, why (at most 300 characters); showing
   * clears both. Null when the organisation has no such visual. It stays
   * hidden through later publishes, until staff show it.
   */
  async setHidden(orgId: OrgId, id: string, hidden: boolean, by: ContentAuthor, reason: string | null = null, at: Date = new Date()): Promise<VisualSummary | null> {
    const rows = await this.#sql.transaction(
      (tx) =>
        tx.query<SummaryRow>(
          `UPDATE content_visuals
              SET hidden_at = $3, hidden_by_id = $4, hidden_by_name = $5, hidden_reason = $6
            WHERE org_id = $1 AND id = $2
            RETURNING ${SUMMARY_COLUMNS}`,
          hidden ? [orgId, id, at, by.id, by.name, reason === null || reason.trim() === "" ? null : reason.trim()] : [orgId, id, null, null, null, null],
        ),
      staff(orgId),
    );
    const row = rows[0];
    return row === undefined ? null : summaryOf(row);
  }
}
