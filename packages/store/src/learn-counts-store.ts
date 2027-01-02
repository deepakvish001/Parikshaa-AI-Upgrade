import { familySql, type OrgId } from "@parikshaa/core";
import { CODE_PROBLEM_SQL, learnScoped } from "./learn-catalog-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The real counts Learn may show publicly (TUF-PARITY-PLAN §2 items 23, 25 and 30; DESIGN-SYSTEM §9): learners,
 * plans made, problems solved, published problems and lessons. Raw numbers, read in the staff scope; the API puts
 * each through the site's floor (learn-config `socialProof`) and keeps them a few minutes, so nothing small or made
 * up is ever shown.
 *
 * Seam (S0b): the counts; the route that serves them (`GET /practice/:site/counts`) and the topics' counts are lane
 * L5a's.
 */

export interface LearnCounts {
  readonly learners: number;
  readonly plans: number;
  /** Distinct (learner, code problem) pairs with a passed submission (an MCQ answered right is not a problem solved). */
  readonly problemsSolved: number;
  /** Published code problems, web problems (0124: a switch of their own) apart: an MCQ is a quiz, not a problem (owner, 17 Dec 2026). */
  readonly problems: number;
  readonly lessons: number;
}

/** A module of a track, with its published problems. */
export interface CountedModule extends Record<string, unknown> {
  readonly track: string;
  readonly title: string;
  readonly problems: number;
}
/** A track's first problem of a level. */
export interface CountedSample extends Record<string, unknown> {
  readonly track: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
}

export class LearnCountsStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async counts(orgId: OrgId): Promise<LearnCounts> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<LearnCounts>(
        `SELECT (SELECT count(*)::int FROM learners WHERE org_id = $1 AND erased_at IS NULL) AS learners,
                (SELECT count(*)::int FROM prep_plans WHERE org_id = $1) AS plans,
                (SELECT count(*)::int FROM (SELECT DISTINCT s.learner_id, s.problem_id FROM practice_submissions s JOIN practice_problems p ON p.org_id = s.org_id AND p.id = s.problem_id
                                               WHERE s.org_id = $1 AND s.status = 'passed' AND ${CODE_PROBLEM_SQL("p")}) x) AS "problemsSolved",
                (SELECT count(*)::int FROM practice_problems p WHERE p.org_id = $1 AND p.published AND ${CODE_PROBLEM_SQL("p")} AND p.question_language IS DISTINCT FROM 'web') AS problems,
                (SELECT count(*)::int FROM prep_lessons WHERE org_id = $1 AND published) AS lessons`,
        [orgId],
      ),
    );
    return rows[0]!;
  }

  /** Published quiz questions by section: how many carry each of `tags` (`aptitude-quant`, `cs-dbms`); one with none is left out. */
  async quizCounts(orgId: OrgId, tags: readonly string[]): Promise<ReadonlyMap<string, number>> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ tag: string; n: number }>(
        `SELECT t.tag, count(*)::int AS n FROM practice_problems p CROSS JOIN LATERAL unnest(p.tags) AS t(tag)
          WHERE p.org_id = $1 AND p.published AND p.question_kind <> 'code' AND t.tag = ANY($2::text[]) GROUP BY t.tag`,
        [orgId, tags],
      ),
    );
    return new Map(rows.map((r) => [r.tag, r.n]));
  }

  /**
   * The published problems of published tracks, module by module in their order (a family's are of every kind, as on its
   * page; another track's are code), and of each track its first problem of each level, one to write before one to choose.
   * For the home page, which names what each kind of problem has.
   */
  async trackProblems(orgId: OrgId, tracks: readonly string[]): Promise<{ readonly modules: readonly CountedModule[]; readonly samples: readonly CountedSample[] }> {
    if (tracks.length === 0) return { modules: [], samples: [] };
    const from = `FROM prep_tracks t
       JOIN prep_modules m ON m.org_id = t.org_id AND m.track_id = t.id
       JOIN prep_items i ON i.org_id = m.org_id AND i.module_id = m.id
       JOIN practice_problems p ON p.org_id = i.org_id AND p.id = i.problem_id
      WHERE t.org_id = $1 AND t.slug = ANY($2::text[]) AND t.published AND p.published AND (${CODE_PROBLEM_SQL("p")} OR ${familySql("p.slug")} IN ('fde', 'lld', 'hld'))`;
    return learnScoped(this.#sql, { orgId, actor: "staff" }, async (tx) => ({
      modules: await tx.query<CountedModule>(`SELECT t.slug AS track, m.title, count(DISTINCT p.id)::int AS problems ${from} GROUP BY t.slug, m.id, m.title, m.position ORDER BY t.slug, m.position`, [orgId, tracks]),
      samples: await tx.query<CountedSample>(
        `SELECT DISTINCT ON (t.slug, p.difficulty) t.slug AS track, p.slug, p.title, p.difficulty ${from} ORDER BY t.slug, p.difficulty, ${CODE_PROBLEM_SQL("p")} DESC, m.position, i.position, p.id`,
        [orgId, tracks],
      ),
    }));
  }

  // ---- TP1 L5a ----
  /**
   * Every tag of a published problem, as a slug (lower case, words joined by "-", the way `patternsOfTags` reads
   * them), with how many published problems carry it and how many learners passed one of them since `since`
   * (distinct learner and problem pairs). Most practised first. Raw: the API applies the floor and keeps it a while.
   */
  async topicCounts(orgId: OrgId, since: Date): Promise<readonly TopicCount[]> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<TopicCount>(
        // Each distinct tag is turned into its slug once, not once a problem it is on (MATERIALIZED keeps it so: inlined,
        // the expression would be worked out again for every row and every filter).
        `WITH raw AS (
           SELECT p.id, t.tag FROM practice_problems p CROSS JOIN LATERAL unnest(p.tags) AS t(tag) WHERE p.org_id = $1 AND p.published AND ${familySql("p.slug")} = 'dsa'
              -- As the list they open: DSA Problems (core problem-families.ts), so code problems; quiz questions only of a site that has nothing else.
              AND (p.question_kind = 'code' OR NOT EXISTS (SELECT 1 FROM practice_problems c WHERE c.org_id = $1 AND c.published AND c.question_kind = 'code'))
         ), slugs AS MATERIALIZED (
           SELECT every_tag.tag, trim(both '-' from regexp_replace(lower(trim(every_tag.tag)), '[^a-z0-9]+', '-', 'g')) AS slug
             FROM (SELECT DISTINCT tag FROM raw) every_tag
         ), tagged AS (
           SELECT DISTINCT raw.id, slugs.slug AS tag FROM raw JOIN slugs ON slugs.tag = raw.tag
         ), solved AS (
           SELECT problem_id, count(DISTINCT learner_id)::int AS n
             FROM practice_submissions
            WHERE org_id = $1 AND status = 'passed' AND created_at >= $2
            GROUP BY problem_id
         )
         SELECT tagged.tag, count(*)::int AS problems, coalesce(sum(solved.n), 0)::int AS "solvedSince"
           FROM tagged LEFT JOIN solved ON solved.problem_id = tagged.id
          WHERE tagged.tag <> ''
          GROUP BY tagged.tag
          ORDER BY "solvedSince" DESC, problems DESC, tagged.tag`,
        [orgId, since.toISOString()],
      ),
    );
  }
  // ---- end L5a ----
}

/** A tag (as a slug), its published problems, and the learners who passed one of them in the window. */
export interface TopicCount {
  readonly tag: string;
  readonly problems: number;
  readonly solvedSince: number;
}
