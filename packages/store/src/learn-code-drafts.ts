import { newestText } from "./learn-export-text.js";
import type { LearnerDataPart } from "./learner-data.js";

/** The code a learner has open on each problem (migration 0124; practice-store.ts `codeDraft`): what of it is theirs. */
export const LEARN_CODE_DRAFTS_DATA: LearnerDataPart = {
  key: "codeDrafts",
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_code_drafts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const drafts = await tx.query(
      `SELECT p.slug AS problem, ${newestText("d.source", "d.updated_at DESC")} AS source, d.updated_at FROM learn_code_drafts d JOIN practice_problems p ON p.org_id = d.org_id AND p.id = d.problem_id
        WHERE d.org_id = $1 AND d.learner_id = $2 ORDER BY d.updated_at DESC`,
      [orgId, learnerId],
    );
    return drafts.length === 0 ? null : drafts;
  },
};
