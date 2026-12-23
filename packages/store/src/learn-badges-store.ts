import type { LearnerDataPart } from "./learner-data.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Streak, badges and rewards (TP2): its tables (migration 0101). Lane A's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 */
export class LearnBadgesStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_BADGES_DATA: LearnerDataPart = {
  key: "badges",
  erase: async () => undefined,
  read: async () => null,
};
