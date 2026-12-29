import type { Question, QuestionId } from "@parikshaa/core";
import { withScope, type Scope } from "./ledger-store.js";
import { enqueue } from "./outbox-store.js";
import { BANK_COLUMNS, toBankEntry, type BankDraft, type BankEntry, type BankRow, type Difficulty } from "./question-bank.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Questions drafted by the AI for an organisation's bank (migration 0139;
 * docs/HIRE-V2.md §7, §10 F16, P21; H6): what was asked for, what was written,
 * and what a person decided. A draft is kept apart from the bank, and enters
 * it only through {@link QuestionDraftStore.approve}.
 */

/** What the outbox item that asks for drafts is called: they are written in a loop of their own, and the mail worker leaves them to it. */
export const DRAFTS_PURPOSE = "question_drafts";

export type DraftKind = "mcq" | "numeric" | "code";

export interface DraftsAsked {
  readonly topic: string;
  readonly skills: readonly string[];
  /** What the work is like, in the company's words; empty if nothing was said. */
  readonly about: string;
  readonly kind: DraftKind;
  readonly difficulty: Difficulty;
  readonly count: number;
  readonly marks: number;
}

export interface DraftsDropped {
  /** Not a sound question: an option twice, an answer among the wrong ones, a part missing. */
  readonly invalid: number;
  /** Said what the bank, the Library or another draft says. */
  readonly alike: number;
  /** A code draft whose reference program failed. */
  readonly reference: number;
}

export interface DraftAsk {
  readonly id: string;
  readonly asked: DraftsAsked;
  readonly askedBy: string;
  readonly at: string;
  readonly status: "waiting" | "writing" | "done" | "failed";
  readonly reason: string | null;
  readonly written: number;
  readonly dropped: DraftsDropped;
}

export interface ReferenceProgram {
  readonly language: string;
  readonly source: string;
}

export interface NewQuestionDraft extends BankDraft {
  readonly explanation: string;
  readonly reference: ReferenceProgram | null;
}

export interface QuestionDraft extends Omit<NewQuestionDraft, "question"> {
  readonly id: string;
  readonly askId: string;
  readonly question: Question;
  readonly status: "waiting" | "approved" | "discarded";
  /** Goes up with each edit: an approval names the one its giver read. */
  readonly revision: number;
  readonly at: string;
  readonly editedAt: string | null;
}

/** An ask being worked on: the model's answer is there already when an earlier try got that far. */
export interface AskInHand {
  readonly asked: DraftsAsked;
  readonly askedBy: string;
  readonly reply: unknown;
}

interface AskRow {
  id: string;
  asked: DraftsAsked;
  asked_by: string;
  created_at: string | Date;
  status: DraftAsk["status"];
  reason: string | null;
  written: number | string;
  dropped: Partial<DraftsDropped>;
}

interface DraftRow {
  id: string;
  ask_id: string;
  question: Question;
  topic: string;
  difficulty: Difficulty;
  tags: string[];
  explanation: string;
  reference: ReferenceProgram | null;
  status: QuestionDraft["status"];
  revision: number | string;
  created_at: string | Date;
  edited_at: string | Date | null;
}

const ASK = "id, asked, asked_by, created_at, status, reason, written, dropped";
const DRAFT = "id, ask_id, question, topic, difficulty, tags, explanation, reference, status, revision, created_at, edited_at";
const iso = (d: string | Date) => new Date(d).toISOString();

const toAsk = (r: AskRow): DraftAsk => ({
  id: r.id,
  asked: r.asked,
  askedBy: r.asked_by,
  at: iso(r.created_at),
  status: r.status,
  reason: r.reason,
  written: Number(r.written),
  dropped: { invalid: r.dropped.invalid ?? 0, alike: r.dropped.alike ?? 0, reference: r.dropped.reference ?? 0 },
});

const toDraft = (r: DraftRow): QuestionDraft => ({
  id: r.id,
  askId: r.ask_id,
  question: r.question,
  topic: r.topic,
  difficulty: r.difficulty,
  tags: r.tags,
  explanation: r.explanation,
  reference: r.reference,
  status: r.status,
  revision: Number(r.revision),
  at: iso(r.created_at),
  editedAt: r.edited_at === null ? null : iso(r.edited_at),
});

export class QuestionDraftStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  async #alone(tx: SqlExecutor, scope: Scope): Promise<void> {
    await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`question_drafts:${scope.orgId}`]);
  }

  // --- asking ------------------------------------------------------------------------------

  /**
   * Keep what was asked, and queue it. Refused while `limits.asks` of the
   * organisation's are still being written, or when the drafts waiting to be
   * read, with those on their way, would pass `limits.drafts`.
   */
  async ask(scope: Scope, asked: DraftsAsked, by: string, limits: { readonly asks: number; readonly drafts: number }, now: Date): Promise<DraftAsk | { readonly refused: "asks" | "drafts" }> {
    return withScope(this.#sql, scope, async (tx) => {
      // Two asks at once are counted one after the other.
      await this.#alone(tx, scope);
      const [n] = await tx.query<{ asks: number | string; coming: number | string; waiting: number | string }>(
        `SELECT count(*) AS asks, coalesce(sum((asked ->> 'count')::int), 0) AS coming,
                (SELECT count(*) FROM question_drafts WHERE org_id = $1 AND status = 'waiting') AS waiting
           FROM question_draft_asks WHERE org_id = $1 AND status IN ('waiting', 'writing')`,
        [scope.orgId],
      );
      if (Number(n!.asks) >= limits.asks) return { refused: "asks" };
      if (Number(n!.waiting) + Number(n!.coming) + asked.count > limits.drafts) return { refused: "drafts" };
      const id = this.#newId();
      const [row] = await tx.query<AskRow>(
        `INSERT INTO question_draft_asks (org_id, id, asked, asked_by, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING ${ASK}`,
        [scope.orgId, id, JSON.stringify(asked), by, now.toISOString()],
      );
      await enqueue(tx, scope.orgId, [{ id: `drafts:${id}`, kind: "hire", purpose: DRAFTS_PURPOSE, subject: { askId: id }, sendAfter: now }], this.#newId);
      return toAsk(row!);
    });
  }

  /** The latest asks, newest first. */
  async asks(scope: Scope, limit = 5): Promise<readonly DraftAsk[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (await tx.query<AskRow>(`SELECT ${ASK} FROM question_draft_asks WHERE org_id = $1 ORDER BY created_at DESC, id LIMIT $2`, [scope.orgId, limit])).map(toAsk),
    );
  }

  // --- writing them, in the loop ------------------------------------------------------------

  /** Take an ask in hand. Null: it is finished, or someone began it after `staleBefore` and may still be at it. */
  async begin(scope: Scope, id: string, now: Date, staleBefore: Date): Promise<AskInHand | "finished" | "in_hand"> {
    return withScope(this.#sql, scope, async (tx) => {
      const [row] = await tx.query<{ asked: DraftsAsked; asked_by: string; reply: unknown }>(
        `UPDATE question_draft_asks SET status = 'writing', started_at = $3
          WHERE org_id = $1 AND id = $2 AND (status = 'waiting' OR (status = 'writing' AND started_at < $4))
        RETURNING asked, asked_by, reply`,
        [scope.orgId, id, now.toISOString(), staleBefore.toISOString()],
      );
      if (row !== undefined) return { asked: row.asked, askedBy: row.asked_by, reply: row.reply };
      const [held] = await tx.query(`SELECT 1 FROM question_draft_asks WHERE org_id = $1 AND id = $2 AND status = 'writing'`, [scope.orgId, id]);
      return held === undefined ? "finished" : "in_hand";
    });
  }

  /** Keep the model's answer: paid for once, whatever happens next. */
  async replied(scope: Scope, id: string, model: string, reply: unknown): Promise<void> {
    await withScope(this.#sql, scope, (tx) => tx.query(`UPDATE question_draft_asks SET reply = $3, model = $4 WHERE org_id = $1 AND id = $2`, [scope.orgId, id, JSON.stringify(reply), model]));
  }

  /** Put an ask back for another try. */
  async release(scope: Scope, id: string): Promise<void> {
    await withScope(this.#sql, scope, (tx) => tx.query(`UPDATE question_draft_asks SET status = 'waiting' WHERE org_id = $1 AND id = $2 AND status = 'writing'`, [scope.orgId, id]));
  }

  async fail(scope: Scope, id: string, reason: string, now: Date): Promise<void> {
    await withScope(this.#sql, scope, (tx) =>
      tx.query(`UPDATE question_draft_asks SET status = 'failed', reason = $3, finished_at = $4, reply = NULL WHERE org_id = $1 AND id = $2 AND status <> 'done'`, [scope.orgId, id, reason, now.toISOString()]),
    );
  }

  /**
   * Save what was written, and close the ask: once, however often it is tried.
   * One ask of an organisation is saved at a time, and `alike` is asked again
   * then: two asks written side by side could not see each other's drafts.
   */
  async finish(scope: Scope, id: string, made: readonly NewQuestionDraft[], found: DraftsDropped, now: Date, alike: (stem: string, others: readonly string[]) => boolean = () => false): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      await this.#alone(tx, scope);
      const others = (await tx.query<{ stem: string }>(`SELECT question ->> 'stem' AS stem FROM question_drafts WHERE org_id = $1`, [scope.orgId])).map((r) => r.stem);
      const drafts = made.filter((d) => !alike(d.question.stem, others));
      const dropped = { ...found, alike: found.alike + made.length - drafts.length };
      const closed = await tx.query(
        `UPDATE question_draft_asks SET status = 'done', reason = NULL, finished_at = $3, written = $4, dropped = $5, reply = NULL
          WHERE org_id = $1 AND id = $2 AND status = 'writing' RETURNING id`,
        [scope.orgId, id, now.toISOString(), drafts.length, JSON.stringify(dropped)],
      );
      if (closed.length === 0) return false;
      for (const d of drafts) {
        const draftId = this.#newId();
        await tx.query(
          `INSERT INTO question_drafts (org_id, id, ask_id, question, topic, difficulty, tags, explanation, reference, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [scope.orgId, draftId, id, JSON.stringify({ ...d.question, id: draftId }), d.topic.trim(), d.difficulty, [...d.tags], d.explanation, d.reference === null ? null : JSON.stringify(d.reference), now.toISOString()],
        );
      }
      return true;
    });
  }

  /** What every draft says, those decided on too: one thrown away is not written again. */
  async stems(scope: Scope): Promise<readonly { readonly stem: string; readonly topic: string }[]> {
    return withScope(this.#sql, scope, (tx) => tx.query(`SELECT question ->> 'stem' AS stem, topic FROM question_drafts WHERE org_id = $1 ORDER BY created_at DESC`, [scope.orgId]));
  }

  // --- reading and deciding -------------------------------------------------------------------

  /** Those waiting for a person, oldest first. */
  async waiting(scope: Scope): Promise<readonly QuestionDraft[]> {
    return withScope(this.#sql, scope, async (tx) =>
      (await tx.query<DraftRow>(`SELECT ${DRAFT} FROM question_drafts WHERE org_id = $1 AND status = 'waiting' ORDER BY created_at, id`, [scope.orgId])).map(toDraft),
    );
  }

  async get(scope: Scope, id: string): Promise<QuestionDraft | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const [row] = await tx.query<DraftRow>(`SELECT ${DRAFT} FROM question_drafts WHERE org_id = $1 AND id = $2`, [scope.orgId, id]);
      return row === undefined ? null : toDraft(row);
    });
  }

  /** Change a waiting draft. Null if it is decided on, or no longer at the revision its editor read. */
  async edit(scope: Scope, id: string, revision: number, draft: NewQuestionDraft, by: string, now: Date): Promise<QuestionDraft | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const [row] = await tx.query<DraftRow>(
        `UPDATE question_drafts
            SET question = $4, topic = $5, difficulty = $6, tags = $7, explanation = $8, reference = $9, revision = revision + 1, edited_by = $10, edited_at = $11
          WHERE org_id = $1 AND id = $2 AND revision = $3 AND status = 'waiting' RETURNING ${DRAFT}`,
        [
          scope.orgId,
          id,
          revision,
          JSON.stringify({ ...draft.question, id }),
          draft.topic.trim(),
          draft.difficulty,
          [...draft.tags],
          draft.explanation,
          draft.reference === null ? null : JSON.stringify(draft.reference),
          by,
          now.toISOString(),
        ],
      );
      return row === undefined ? null : toDraft(row);
    });
  }

  /** Copy a draft into the bank, as it stood at `revision`, with who approved it. Null if it is not waiting at that revision. */
  async approve(scope: Scope, id: string, revision: number, by: string, now: Date): Promise<BankEntry | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const [draft] = await tx.query<DraftRow & { asked_by: string }>(
        `SELECT ${DRAFT.split(", ").map((c) => `d.${c}`).join(", ")}, a.asked_by
           FROM question_drafts d JOIN question_draft_asks a ON a.org_id = d.org_id AND a.id = d.ask_id
          WHERE d.org_id = $1 AND d.id = $2 AND d.revision = $3 AND d.status = 'waiting' FOR UPDATE OF d`,
        [scope.orgId, id, revision],
      );
      if (draft === undefined) return null;
      const bankId = this.#newId();
      const [row] = await tx.query<BankRow>(
        `INSERT INTO bank_questions AS b (org_id, id, question, topic, difficulty, tags, source, created_by, approved_by, approved_at)
         VALUES ($1, $2, $3, $4, $5, $6, 'ai', $7, $8, $9) RETURNING ${BANK_COLUMNS}`,
        [scope.orgId, bankId, JSON.stringify({ ...draft.question, id: bankId as QuestionId }), draft.topic, draft.difficulty, draft.tags, draft.asked_by, by, now.toISOString()],
      );
      await tx.query(`UPDATE question_drafts SET status = 'approved', decided_by = $3, decided_at = $4, bank_question_id = $5 WHERE org_id = $1 AND id = $2`, [scope.orgId, id, by, now.toISOString(), bankId]);
      return toBankEntry(row!);
    });
  }

  async discard(scope: Scope, id: string, by: string, now: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query(`UPDATE question_drafts SET status = 'discarded', decided_by = $3, decided_at = $4 WHERE org_id = $1 AND id = $2 AND status = 'waiting' RETURNING id`, [scope.orgId, id, by, now.toISOString()]);
      return rows.length > 0;
    });
  }
}
