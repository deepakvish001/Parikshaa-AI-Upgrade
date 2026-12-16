import type { SqlExecutor } from "./sql.js";

/**
 * Learn's global search (migration 0100's title indexes; TUF-PARITY-PLAN §2 item 3; docs/learn/launch/tp1/map-problem.md
 * §3.2): per type one query over titles in English and Hinglish (`to_tsvector('simple', title || ' ' ||
 * translations->'hi-Latn'->>'title')`, no extension), ranked exact > prefix > words, in the learner's scope so only
 * what is published is found.
 *
 * Seam (S0b): the row shapes; the queries are lane L5b's (the route answers `{q, groups: []}` until then).
 */

export interface SearchProblemRow {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly kind: string;
  readonly languages: readonly string[];
}

export interface SearchLessonRow {
  readonly slug: string;
  readonly title: string;
  readonly estMinutes: number;
}

export class LearnSearchStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /** The executor the lane's queries run on. */
  protected get sql(): SqlExecutor {
    return this.#sql;
  }

  // ---- TP1 L5b ----
  // ---- end L5b ----
}
