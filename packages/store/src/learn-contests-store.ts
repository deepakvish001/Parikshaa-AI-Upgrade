import type { LearnerDataPart } from "./learner-data.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Contests, the rest (TP6): its tables (migration 0111). Lane F's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 */
export class LearnContestsStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_CONTESTS_DATA: LearnerDataPart = {
  key: "contests",
  erase: async () => undefined,
  read: async () => null,
};
