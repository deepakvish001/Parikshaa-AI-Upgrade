import type { OrgId } from "@parikshaa/core";
import type { LearnerDataPart } from "./learner-data.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Which problems a learner was told the answer of (migration 0115): a lesson's quiz, a sprint's quiz, a set handed in, a
 * past contest's released editorial, the tutor's worked solution. A choice or number answered right afterwards is marked
 * right and pays no coins, and a code problem solved afterwards pays half (api prep.ts `afterSubmit`). Written in
 * the transaction that shows it, or before the answer leaves; kept once a question.
 */
export async function markAnswersShown(tx: SqlExecutor, orgId: OrgId, learnerId: string, problemIds: readonly string[], at: Date): Promise<void> {
  if (problemIds.length === 0) return;
  // In one order, so two hand-ins at once wait for each other rather than lock each other out.
  await tx.query(`INSERT INTO learn_answers_shown (org_id, learner_id, problem_id, shown_at) SELECT $1, $2, id, $4 FROM unnest($3::text[]) AS id ORDER BY id ON CONFLICT DO NOTHING`, [
    orgId,
    learnerId,
    [...new Set(problemIds)],
    at,
  ]);
}

/**
 * Whether the learner was told this question's answer, as SQL over `$1` organisation, `$2` learner, `$3` problem: a row
 * of theirs, by its key, or a proctored contest they sat whose published result shows the question it copied.
 */
export const ANSWER_SHOWN = `(EXISTS (SELECT 1 FROM learn_answers_shown a WHERE a.org_id = $1 AND a.learner_id = $2 AND a.problem_id = $3)
  OR EXISTS (SELECT 1 FROM learn_contest_mcq_sources m
               JOIN exam_contests c ON c.org_id = m.org_id AND c.id = m.contest_id AND c.state = 'published'
               JOIN contest_registrations r ON r.org_id = m.org_id AND r.contest_id = m.contest_id AND r.learner_id = $2 AND r.attempt_id IS NOT NULL
              WHERE m.org_id = $1 AND m.problem_id = $3))`;

export const LEARN_ANSWERS_DATA: LearnerDataPart = {
  key: "answersShown",
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_answers_shown WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const rows = await tx.query<{ problem: string; shown_at: string | Date }>(
      `SELECT p.slug AS problem, a.shown_at FROM learn_answers_shown a JOIN practice_problems p ON p.org_id = a.org_id AND p.id = a.problem_id
        WHERE a.org_id = $1 AND a.learner_id = $2 ORDER BY a.shown_at DESC, p.slug LIMIT 20000`,
      [orgId, learnerId],
    );
    return rows.length === 0 ? null : rows.map((r) => ({ problem: r.problem, shownAt: new Date(r.shown_at).toISOString() }));
  },
};
