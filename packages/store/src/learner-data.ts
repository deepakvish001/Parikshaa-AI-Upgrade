import type { OrgId } from "@parikshaa/core";
import { LEARN_ANSWERS_DATA } from "./learn-answers-shown.js";
import { LEARN_BADGES_DATA } from "./learn-badges-store.js";
import { LEARN_SOCIAL_DATA } from "./learn-social-store.js";
import { LEARN_PLANNER_DATA } from "./learn-planner-store.js";
import { LEARN_SPACE_DATA } from "./learn-space-store.js";
import { LEARN_ACCOUNT_DATA } from "./learn-account-store.js";
import { LEARN_HELP_DATA } from "./learn-help-store.js";
import { LEARN_CONTESTS_DATA } from "./learn-contests-store.js";
import { LEARN_APTITUDE_DATA } from "./learn-aptitude-store.js";
import { LEARN_IDE_DATA } from "./learn-ide-store.js";
import { LEARN_PUBLIC_DATA } from "./learn-public-store.js";
import { LEARN_NOTICES_DATA } from "./learn-notice-store.js";
import { LEARN_STAGE_TESTS_DATA } from "./learn-stage-tests-store.js";
import { LEARN_AI_WORK_DATA } from "./learn-ai-work-store.js";
import { LEARN_PROJECTS_DATA } from "./learn-projects-store.js";
import { LEARN_LABS_DATA } from "./learn-labs-store.js";
import { LEARN_BATTLES_DATA } from "./learn-battles-store.js";
import { LEARN_FRIENDS_DATA } from "./learn-friends-store.js";
import { LEARN_PROOF_DATA } from "./learn-proof-store.js";
import { LEARNER_RESET_DATA } from "./learner-reset-store.js";
import { LEARN_CODE_DRAFTS_DATA } from "./learn-code-drafts.js";
import type { SqlExecutor } from "./sql.js";

/**
 * What Learn's newer tables (migrations 0101 to 0171) keep of one learner, table owner by table owner
 * (docs/learn/launch/tp-all/SEAM.md). Deleting an account runs every part's `erase` inside `eraseLearner`'s transaction
 * (practice-store.ts), and the learner's download holds every part's `read` under its `key` (`readLearnerData`).
 *
 * A lane with a table that names a learner fills in its own store's part; nobody edits `eraseLearner` for it.
 */
export interface LearnerDataPart {
  readonly key: string;
  /** Delete the learner's rows, or take their name off what others still read. In the staff scope of the organisation. */
  readonly erase: (tx: SqlExecutor, orgId: OrgId, learnerId: string) => Promise<unknown>;
  /** The learner's rows as plain JSON for their own download, without another learner's data; null for none. */
  readonly read: (tx: SqlExecutor, orgId: OrgId, learnerId: string) => Promise<unknown>;
}

/** Every part, in migration order. A function, not a constant: the stores and this file import each other. */
export const learnerDataParts = (): readonly LearnerDataPart[] => [
  LEARN_BADGES_DATA,
  LEARN_SOCIAL_DATA,
  LEARN_PLANNER_DATA,
  LEARN_SPACE_DATA,
  LEARN_ACCOUNT_DATA,
  LEARN_HELP_DATA,
  LEARN_CONTESTS_DATA,
  LEARN_APTITUDE_DATA,
  LEARN_IDE_DATA,
  LEARN_PUBLIC_DATA,
  LEARN_NOTICES_DATA,
  LEARNER_RESET_DATA,
  LEARN_ANSWERS_DATA,
  LEARN_STAGE_TESTS_DATA,
  LEARN_CODE_DRAFTS_DATA,
  LEARN_AI_WORK_DATA,
  LEARN_PROOF_DATA,
  LEARN_PROJECTS_DATA,
  LEARN_LABS_DATA,
  LEARN_BATTLES_DATA,
  LEARN_FRIENDS_DATA,
];

/** Every part's rows of one learner, by key, without the parts that hold none. Run in the staff scope. */
export async function readLearnerData(tx: SqlExecutor, orgId: OrgId, learnerId: string): Promise<Readonly<Record<string, unknown>>> {
  const out: Record<string, unknown> = {};
  for (const part of learnerDataParts()) {
    const rows = await part.read(tx, orgId, learnerId);
    if (rows !== null && rows !== undefined) out[part.key] = rows;
  }
  return out;
}
