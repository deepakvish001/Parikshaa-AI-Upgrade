import type { Question, QuestionId } from "@parikshaa/core";
import { withScope, type Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * An organisation's question bank (ROADMAP §3).
 *
 * Staff only — the bank holds answer keys, and row-level security admits no
 * candidate scope to it. Questions are archived rather than deleted: an exam
 * built last year from a question should still be able to say where it came
 * from.
 */

export type Difficulty = "easy" | "medium" | "hard";

export interface BankEntry {
  readonly id: string;
  readonly question: Question;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly updatedAt: string;
  readonly archived: boolean;
  /** Where it came from. `ai`: drafted by the model, and approved by a person. */
  readonly source: BankSource;
  /** How many exams hold a copy of it, how many people were given it, and when either last happened. */
  readonly uses: number;
  readonly seen: number;
  readonly lastUsedAt: string | null;
}

export type BankSource = "manual" | "import" | "starter" | "library" | "ai";

/** A question to file, without an id: the bank assigns one. */
export interface BankDraft {
  readonly question: DistributiveOmit<Question, "id">;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export interface BankFilter {
  readonly topic?: string;
  readonly difficulty?: Difficulty;
  readonly tag?: string;
  /** Matched against the question's stem, case-insensitively. */
  readonly search?: string;
  readonly kind?: Question["kind"];
  /** Only those taken from the Parikshaa Library, or only the others. */
  readonly fromLibrary?: boolean;
  readonly includeArchived?: boolean;
}

interface Row {
  id: string;
  question: Question;
  topic: string;
  difficulty: Difficulty;
  tags: string[];
  updated_at: string | Date;
  archived_at: string | Date | null;
  source: BankSource;
  uses: number | string;
  seen: number | string;
  last_used_at: string | Date | null;
}

/** What an entry is read from, of the bank row called `b`. */
export const BANK_COLUMNS = `b.id, b.question, b.topic, b.difficulty, b.tags, b.updated_at, b.archived_at, b.source,
  (SELECT count(*) FROM bank_question_uses u WHERE u.org_id = b.org_id AND u.question_id = b.id) AS uses,
  (SELECT coalesce(sum(u.seen), 0) FROM bank_question_uses u WHERE u.org_id = b.org_id AND u.question_id = b.id) AS seen,
  (SELECT max(greatest(u.used_at, u.last_seen_at)) FROM bank_question_uses u WHERE u.org_id = b.org_id AND u.question_id = b.id) AS last_used_at`;

export type BankRow = Row;

export const toBankEntry = (row: Row): BankEntry => ({
  id: row.id,
  question: row.question,
  topic: row.topic,
  difficulty: row.difficulty,
  tags: row.tags,
  updatedAt: new Date(row.updated_at).toISOString(),
  archived: row.archived_at !== null,
  source: row.source,
  uses: Number(row.uses),
  seen: Number(row.seen),
  lastUsedAt: row.last_used_at === null ? null : new Date(row.last_used_at).toISOString(),
});

/** How many rows `every` reads at a time. */
const PAGE = 1000;

export class QuestionBank {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** File several questions at once: all of them, or — if any insert fails — none. */
  async add(scope: Scope, drafts: readonly BankDraft[], from: { readonly source?: BankSource; readonly by?: string | null } = {}): Promise<readonly BankEntry[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const added: BankEntry[] = [];
      for (const draft of drafts) {
        const id = this.#newId();
        const question = { ...draft.question, id: id as QuestionId } as Question;
        const rows = await tx.query<Row>(
          `INSERT INTO bank_questions AS b (org_id, id, question, topic, difficulty, tags, source, created_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           RETURNING ${BANK_COLUMNS}`,
          [scope.orgId, id, JSON.stringify(question), draft.topic.trim(), draft.difficulty, [...draft.tags], from.source ?? "manual", from.by ?? null],
        );
        added.push(toBankEntry(rows[0]!));
      }
      return added;
    });
  }

  async update(scope: Scope, id: string, draft: BankDraft): Promise<BankEntry | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const question = { ...draft.question, id: id as QuestionId } as Question;
      const rows = await tx.query<Row>(
        `UPDATE bank_questions b
            SET question = $3, topic = $4, difficulty = $5, tags = $6, updated_at = now()
          WHERE org_id = $1 AND id = $2
        RETURNING ${BANK_COLUMNS}`,
        [scope.orgId, id, JSON.stringify(question), draft.topic.trim(), draft.difficulty, [...draft.tags]],
      );
      return rows[0] === undefined ? null : toBankEntry(rows[0]);
    });
  }

  async archive(scope: Scope, id: string): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE bank_questions SET archived_at = now()
          WHERE org_id = $1 AND id = $2 AND archived_at IS NULL RETURNING id`,
        [scope.orgId, id],
      );
      return rows.length > 0;
    });
  }

  /** The first thousand. */
  async list(scope: Scope, filter: BankFilter = {}): Promise<readonly BankEntry[]> {
    return (await this.page(scope, filter, { limit: PAGE, offset: 0 })).items;
  }

  /** One page of the questions that match, and how many match in all. */
  async page(scope: Scope, filter: BankFilter, page: { readonly limit: number; readonly offset: number }): Promise<{ readonly items: readonly BankEntry[]; readonly total: number }> {
    return withScope(this.#sql, scope, async (tx) => {
      const matching = `org_id = $1
            AND ($2::text IS NULL OR topic = $2)
            AND ($3::text IS NULL OR difficulty = $3)
            AND ($4::text IS NULL OR $4 = ANY (tags))
            AND ($5::text IS NULL OR position(lower($5) IN lower(question ->> 'stem')) > 0)
            AND ($6 OR archived_at IS NULL)
            AND ($7::text IS NULL OR question ->> 'kind' = $7)
            AND ($8::boolean IS NULL OR (source = 'library') = $8)`;
      const params = [
        scope.orgId,
        filter.topic ?? null,
        filter.difficulty ?? null,
        filter.tag ?? null,
        filter.search ?? null,
        filter.includeArchived ?? false,
        filter.kind ?? null,
        filter.fromLibrary ?? null,
      ];
      // The id last: questions filed in one go share their moment, and a page must begin where the one before ended.
      const rows = await tx.query<Row>(`SELECT ${BANK_COLUMNS} FROM bank_questions b WHERE ${matching} ORDER BY topic, updated_at DESC, id LIMIT $9 OFFSET $10`, [...params, page.limit, page.offset]);
      const [count] = await tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM bank_questions WHERE ${matching}`, params);
      return { items: rows.map(toBankEntry), total: Number(count?.n ?? 0) };
    });
  }

  /** The whole bank as it is used today, however large: `list` stops at a thousand, for a page. */
  async every(scope: Scope): Promise<readonly BankEntry[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const all: BankEntry[] = [];
      for (let after = ""; ; ) {
        const rows = await tx.query<Row>(
          `SELECT ${BANK_COLUMNS} FROM bank_questions b WHERE org_id = $1 AND archived_at IS NULL AND id > $2 ORDER BY id LIMIT ${PAGE}`,
          [scope.orgId, after],
        );
        all.push(...rows.map(toBankEntry));
        if (rows.length < PAGE) break;
        after = rows.at(-1)!.id;
      }
      return all.sort((a, b) => (a.topic === b.topic ? b.updatedAt.localeCompare(a.updatedAt) : a.topic < b.topic ? -1 : 1));
    });
  }

  /** The questions with these ids that are in the bank today. */
  async named(scope: Scope, ids: readonly string[]): Promise<readonly BankEntry[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (await tx.query<Row>(`SELECT ${BANK_COLUMNS} FROM bank_questions b WHERE org_id = $1 AND archived_at IS NULL AND id = ANY ($2)`, [scope.orgId, [...ids]])).map(toBankEntry),
    );
  }

  /** What every question says, those put away too: for telling whether a new one says the same. */
  async stems(scope: Scope): Promise<readonly { readonly stem: string; readonly topic: string }[]> {
    return withScope(this.#sql, scope, (tx) => tx.query(`SELECT question ->> 'stem' AS stem, topic FROM bank_questions WHERE org_id = $1 ORDER BY updated_at DESC`, [scope.orgId]));
  }

  /** Topics in use, for a filter menu. */
  async topics(scope: Scope): Promise<readonly string[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ topic: string }>(
        `SELECT DISTINCT topic FROM bank_questions
          WHERE org_id = $1 AND archived_at IS NULL AND topic <> '' ORDER BY topic`,
        [scope.orgId],
      );
      return rows.map((r) => r.topic);
    });
  }
}
