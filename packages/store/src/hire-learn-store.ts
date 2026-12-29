import type { OrgId } from "@parikshaa/core";
import { hireApplicant, hireScoped, hireStaff } from "./candidate-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Which applications a candidate shows their Learn record with (docs/HIRE-V2.md §10 M1; migration 0134). Written and read
 * back as the candidate; a company's staff read only what is shared with their own organisation. Never the record itself.
 */

/** An application a record is shown with, for its company: whose, and which Learn account. */
export interface LearnShare {
  readonly candidateId: string;
  readonly learnerId: string;
  /** The candidate's address as it is now. */
  readonly email: string;
}

export class HireLearnStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async share(candidateId: string, orgId: OrgId, applicationId: string, learnerId: string, now: Date): Promise<void> {
    await hireScoped(this.#sql, hireApplicant(candidateId, orgId), (tx) =>
      tx.query(
        `INSERT INTO candidate_learn_shares (candidate_id, org_id, application_id, learner_id, shared_at) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (org_id, application_id) DO UPDATE SET learner_id = $4, shared_at = $5`,
        [candidateId, orgId, applicationId, learnerId, now],
      ),
    );
  }

  /** Stop showing it: with one application, or (null) with all. Returns how many. */
  async stop(candidateId: string, applicationId: string | null): Promise<number> {
    return hireScoped(this.#sql, hireApplicant(candidateId), async (tx) => {
      const gone = await tx.query(`DELETE FROM candidate_learn_shares WHERE candidate_id = $1 AND ($2::text IS NULL OR application_id = $2) RETURNING application_id`, [candidateId, applicationId]);
      return gone.length;
    });
  }

  /** What a candidate shares, newest first. */
  async of(candidateId: string): Promise<readonly { readonly orgId: string; readonly applicationId: string; readonly learnerId: string }[]> {
    return hireScoped(this.#sql, hireApplicant(candidateId), async (tx) =>
      (
        await tx.query<{ org_id: string; application_id: string; learner_id: string }>(
          `SELECT org_id, application_id, learner_id FROM candidate_learn_shares WHERE candidate_id = $1 ORDER BY shared_at DESC, application_id`,
          [candidateId],
        )
      ).map((r) => ({ orgId: r.org_id, applicationId: r.application_id, learnerId: r.learner_id })),
    );
  }

  /** What is shared with a company for an application of its own that still stands; null: nothing. */
  async sharedWith(orgId: OrgId, applicationId: string): Promise<LearnShare | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ candidate_id: string; learner_id: string; email: string }>(
        `SELECT s.candidate_id, s.learner_id, c.email FROM candidate_learn_shares s
           JOIN hire_applications a ON a.org_id = s.org_id AND a.id = s.application_id AND a.candidate_id = s.candidate_id
           JOIN candidate_accounts c ON c.id = s.candidate_id
          WHERE s.org_id = $1 AND s.application_id = $2 AND a.erased_at IS NULL AND a.status <> 'withdrawn' AND c.erased_at IS NULL`,
        [orgId, applicationId],
      );
      return r === undefined ? null : { candidateId: r.candidate_id, learnerId: r.learner_id, email: r.email };
    });
  }
}
