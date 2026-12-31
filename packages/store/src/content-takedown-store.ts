import type { OrgId } from "@parikshaa/core";
import type { SqlExecutor, TransactionSettings } from "./sql.js";

/**
 * Takedowns (migration 0168; docs/OPERATIONS.md "Taking content down"): a problem, a lesson, a project or a lab taken
 * away from learners at once, whatever still points at it, and put back as it was.
 *
 * The database holds it, not each query: a row taken down is found by no read, in any scope, unless its transaction
 * says it may see it. Whoever writes content must (`seesTakenDown`), so a corrected version can be published while the
 * item is down; everyone else finds nothing at its address. A new way to reach a problem needs no thought of this.
 */
export const TAKEDOWN_KINDS = ["problem", "lesson", "project", "lab"] as const;
export type TakedownKind = (typeof TAKEDOWN_KINDS)[number];
export const TAKEDOWN_REASONS = ["copyright", "wrong", "unlawful", "other"] as const;
export type TakedownReason = (typeof TAKEDOWN_REASONS)[number];

const SEEN = { "parikshaa.takedowns": "seen" } as const;

/** `sql`, whose transactions also find what was taken down: for the code that publishes content, and for nothing that answers a learner. */
export function seesTakenDown(sql: SqlExecutor): SqlExecutor {
  return {
    query: (text, params) => sql.query(text, params),
    exec: (text) => sql.exec(text),
    transaction: (fn, settings) => sql.transaction(fn, { ...settings, ...SEEN }),
  };
}

export interface Takedown {
  readonly id: string;
  readonly kind: TakedownKind;
  readonly slug: string;
  readonly title: string;
  readonly reason: TakedownReason;
  readonly note: string;
  readonly reference: string;
  readonly takenDownAt: string;
  readonly takenDownBy: string;
  readonly putBackAt: string | null;
  readonly putBackBy: string | null;
  readonly putBackNote: string;
}

/** Where learners meet a problem besides its own page: what staff look at before they take it down. */
export interface TakedownUses {
  /** Contests that name it and have not ended: `running` ones lose a problem as they run. */
  readonly contests: readonly { readonly title: string; readonly running: boolean }[];
  /** Proctored contests with a copy of it: a copy is the contest's own, so it stays there. */
  readonly copies: readonly { readonly title: string; readonly state: string }[];
  readonly sets: readonly string[];
  readonly lessons: readonly string[];
}

export interface TakedownTarget {
  readonly kind: TakedownKind;
  readonly slug: string;
  readonly title: string;
  readonly published: boolean;
  /** When it was taken down; null, it is not. */
  readonly takenDownAt: string | null;
  /** A lesson's quiz and hands-on problems, which go with it. */
  readonly problems: number;
  readonly uses: TakedownUses;
}

const TABLE: Readonly<Record<TakedownKind, string>> = { problem: "practice_problems", lesson: "prep_lessons", project: "learn_projects", lab: "learn_labs" };
/** A project's and a lab's address is its id. */
const ADDRESS: Readonly<Record<TakedownKind, string>> = { problem: "slug", lesson: "slug", project: "id", lab: "id" };

interface Row {
  id: string; kind: TakedownKind; slug: string; title: string; reason: TakedownReason; note: string; reference: string;
  taken_down_at: string | Date; taken_down_by: string; put_back_at: string | Date | null; put_back_by: string | null; put_back_note: string;
}
const COLUMNS = `id, kind, slug, title, reason, note, reference, taken_down_at, taken_down_by, put_back_at, put_back_by, put_back_note`;
const iso = (at: string | Date) => new Date(at).toISOString();
const toTakedown = (r: Row): Takedown => ({
  id: r.id, kind: r.kind, slug: r.slug, title: r.title, reason: r.reason, note: r.note, reference: r.reference,
  takenDownAt: iso(r.taken_down_at), takenDownBy: r.taken_down_by,
  putBackAt: r.put_back_at === null ? null : iso(r.put_back_at), putBackBy: r.put_back_by, putBackNote: r.put_back_note,
});
const scope = (orgId: OrgId): TransactionSettings => ({ "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "", ...SEEN });

export class ContentTakedownStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** What is at this address, and where else learners meet it now. Null: nothing. */
  async target(orgId: OrgId, kind: TakedownKind, slug: string, at: Date = new Date()): Promise<TakedownTarget | null> {
    return this.#sql.transaction(async (tx) => {
      const row = await find(tx, orgId, kind, slug, false);
      if (row === null) return null;
      const problems = kind === "problem" ? [row.id] : kind === "lesson" ? await childrenOf(tx, orgId, row.id) : [];
      return {
        kind,
        slug,
        title: row.title,
        published: row.published,
        takenDownAt: row.taken_down_at === null ? null : iso(row.taken_down_at),
        problems: kind === "lesson" ? problems.length : 0,
        uses: problems.length === 0 ? { contests: [], copies: [], sets: [], lessons: [] } : await usesOf(tx, orgId, problems, kind === "lesson" ? row.id : null, at),
      };
    }, scope(orgId));
  }

  /**
   * Takes it down, a lesson with its quiz and hands-on problems. `missing`: nothing at this address; `down`: it is
   * down already. `problems`: the problems it reached, whose pictures the CDN may keep.
   */
  async takeDown(
    orgId: OrgId,
    input: { readonly kind: TakedownKind; readonly slug: string; readonly reason: TakedownReason; readonly note: string; readonly reference: string; readonly by: string },
    at: Date = new Date(),
  ): Promise<{ readonly takedown: Takedown; readonly problems: readonly string[] } | "missing" | "down"> {
    return this.#sql.transaction(async (tx) => {
      const row = await find(tx, orgId, input.kind, input.slug, true);
      if (row === null) return "missing";
      const [now] = await tx.query(`SELECT 1 FROM content_takedowns WHERE org_id = $1 AND kind = $2 AND target_id = $3 AND put_back_at IS NULL`, [orgId, input.kind, row.id]);
      if (now !== undefined) return "down";
      const children = input.kind === "lesson" ? await childrenOf(tx, orgId, row.id) : [];
      const [kept] = await tx.query<Row>(
        `INSERT INTO content_takedowns (org_id, id, kind, target_id, slug, title, with_problems, reason, note, reference, taken_down_at, taken_down_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING ${COLUMNS}`,
        [orgId, this.#newId(), input.kind, row.id, input.slug, row.title, children, input.reason, input.note, input.reference, at, input.by],
      );
      await mark(tx, orgId, input.kind, [row.id], at);
      if (children.length > 0) await mark(tx, orgId, "problem", children, at);
      return { takedown: toTakedown(kept!), problems: input.kind === "problem" ? [row.id] : children };
    }, scope(orgId));
  }

  /** Puts it back as it was: shown again if it was shown, a draft if it was one. Null: it is not down. */
  async putBack(orgId: OrgId, id: string, by: string, note: string, at: Date = new Date()): Promise<Takedown | null> {
    return this.#sql.transaction(async (tx) => {
      const [kept] = await tx.query<Row & { target_id: string; with_problems: string[] }>(
        `UPDATE content_takedowns SET put_back_at = $3, put_back_by = $4, put_back_note = $5
          WHERE org_id = $1 AND id = $2 AND put_back_at IS NULL RETURNING ${COLUMNS}, target_id, with_problems`,
        [orgId, id, at, by, note],
      );
      if (kept === undefined) return null;
      const problems = kept.kind === "problem" ? [kept.target_id] : kept.with_problems;
      // One that another takedown still holds, its own or a lesson's, stays down.
      const held = new Set(
        (
          await tx.query<{ id: string }>(
            `SELECT p AS id FROM content_takedowns t, unnest(CASE WHEN t.kind = 'problem' THEN ARRAY[t.target_id] ELSE t.with_problems END) AS p
              WHERE t.org_id = $1 AND t.put_back_at IS NULL AND p = ANY($2::text[])`,
            [orgId, problems],
          )
        ).map((r) => r.id),
      );
      if (kept.kind !== "problem") await mark(tx, orgId, kept.kind, [kept.target_id], null);
      const free = problems.filter((p) => !held.has(p));
      if (free.length > 0) await mark(tx, orgId, "problem", free, null);
      return toTakedown(kept);
    }, scope(orgId));
  }

  /** The latest first: what is down now, or what was put back. */
  async list(orgId: OrgId, down: boolean, limit = 200): Promise<readonly Takedown[]> {
    const rows = await this.#sql.transaction(
      (tx) => tx.query<Row>(`SELECT ${COLUMNS} FROM content_takedowns WHERE org_id = $1 AND (put_back_at IS NULL) = $2 ORDER BY coalesce(put_back_at, taken_down_at) DESC, id LIMIT $3`, [orgId, down, limit]),
      scope(orgId),
    );
    return rows.map(toTakedown);
  }
}

interface Found { id: string; title: string; published: boolean; taken_down_at: string | Date | null }
const find = async (tx: SqlExecutor, orgId: OrgId, kind: TakedownKind, slug: string, lock: boolean): Promise<Found | null> =>
  (await tx.query<Found>(`SELECT id, title, published, taken_down_at FROM ${TABLE[kind]} WHERE org_id = $1 AND ${ADDRESS[kind]} = $2${lock ? " FOR UPDATE" : ""}`, [orgId, slug]))[0] ?? null;

/** `updated_at` moves with it, so every kept list of what is published is read again (api published-content.ts). */
const mark = (tx: SqlExecutor, orgId: OrgId, kind: TakedownKind, ids: readonly string[], at: Date | null) =>
  tx.query(`UPDATE ${TABLE[kind]} SET taken_down_at = $3::timestamptz, updated_at = now() WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, ids, at]);

/** What a lesson's item published under it: its quiz and hands-on problems. A problem staff added to its quiz by hand is not the lesson's. */
const childrenOf = async (tx: SqlExecutor, orgId: OrgId, lessonId: string): Promise<string[]> =>
  (
    await tx.query<{ id: string }>(
      `SELECT p.id FROM practice_problems p WHERE p.org_id = $1 AND p.id IN (
         SELECT c.value FROM content_items i, jsonb_each_text(i.children) c WHERE i.org_id = $1 AND i.namespace = 'lesson' AND i.lesson_id = $2)
        ORDER BY p.id`,
      [orgId, lessonId],
    )
  ).map((r) => r.id);

async function usesOf(tx: SqlExecutor, orgId: OrgId, problems: readonly string[], lessonId: string | null, at: Date): Promise<TakedownUses> {
  const contests = await tx.query<{ title: string; running: boolean }>(
    `SELECT title, starts_at <= $3::timestamptz AS running FROM contests WHERE org_id = $1 AND problem_ids && $2::text[] AND ends_at > $3::timestamptz ORDER BY starts_at`,
    [orgId, problems, at],
  );
  const copies = await tx.query<{ title: string; state: string }>(
    `SELECT DISTINCT c.title, c.state FROM exam_contest_problems p JOIN exam_contests c ON c.org_id = p.org_id AND c.id = p.contest_id
      WHERE p.org_id = $1 AND p.source_problem_id = ANY($2::text[]) ORDER BY 1`,
    [orgId, problems],
  );
  const sets = await tx.query<{ title: string }>(
    `SELECT DISTINCT s.title FROM learn_set_items i JOIN learn_sets s ON s.org_id = i.org_id AND s.id = i.set_id WHERE i.org_id = $1 AND i.problem_id = ANY($2::text[]) ORDER BY 1`,
    [orgId, problems],
  );
  const lessons = await tx.query<{ title: string }>(
    `SELECT DISTINCT l.title FROM prep_lesson_quiz q JOIN prep_lessons l ON l.org_id = q.org_id AND l.id = q.lesson_id
      WHERE q.org_id = $1 AND q.problem_id = ANY($2::text[]) AND ($3::text IS NULL OR l.id <> $3) ORDER BY 1`,
    [orgId, problems, lessonId],
  );
  return { contests, copies, sets: sets.map((s) => s.title), lessons: lessons.map((l) => l.title) };
}
