/**
 * Learn's list, count and search queries as they were before migration 0107, which read every row's `question` or
 * `translations` for one small field: kept word for word, for two uses. The tests hold the queries of today to the same
 * rows (learn-speed.test.ts), and scripts/learn-speed-bench.mjs times both. Nothing else may run these.
 *
 * Only erasable types here: the script imports this file as it is.
 */

export interface ReferenceQuery {
  readonly text: string;
  readonly params: readonly unknown[];
}

const HG = (t: string) => `coalesce(${t}.translations -> 'hi-Latn' ->> 'title', '')`;
const EN = (t: string) => `coalesce(${t}.translations -> 'en' ->> 'title', '')`;
const VECTOR = (t: string) => `to_tsvector('simple'::regconfig, ${t}.title || ' ' || ${HG(t)})`;
const MATCH = (t: string, text: string, like: string) =>
  `(${t}.title ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${HG(t)} ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${EN(t)} ILIKE '%' || ${like} || '%' ESCAPE '\\'
    OR ${VECTOR(t)} @@ websearch_to_tsquery('simple'::regconfig, ${text}))`;
const RANK = (t: string, text: string, like: string) =>
  `((CASE WHEN lower(${text}) IN (lower(${t}.title), lower(${HG(t)}), lower(${EN(t)})) THEN 4 ELSE 0 END)
    + (CASE WHEN lower(${t}.title) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${HG(t)}) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${EN(t)}) LIKE lower(${like}) || '%' ESCAPE '\\' THEN 2 ELSE 0 END)
    + ts_rank(${VECTOR(t)}, websearch_to_tsquery('simple'::regconfig, ${text})))`;
const TAG_SLUG = `trim(both '-' from regexp_replace(lower(trim(t)), '[^a-z0-9]+', '-', 'g'))`;
const BRIEF_FROM = `SELECT p.id, p.slug, p.title, p.difficulty, p.tags, p.position, p.published, q.kind, q.language, q.languages
  FROM practice_problems p CROSS JOIN LATERAL jsonb_to_record(p.question) AS q(kind text, language text, languages jsonb)`;

/** Each query with its parameters, by the store method that ran it. */
export const reference = {
  /** LearnSearchStore.problems */
  searchProblems: (org: string, learner: string | null, text: string, like: string, limit: number): ReferenceQuery => ({
    text: `SELECT slug, title, text_language, translations, difficulty, kind, language, languages, status FROM (
           SELECT p.slug, p.title, p.text_language, p.translations, p.difficulty, x.kind, x.language, x.languages, p.position, p.created_at,
                  ${RANK("p", "$2", "$3")} AS rank,
                  CASE WHEN $5::text = '' THEN NULL
                       WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = p.org_id AND s.learner_id = $5 AND s.problem_id = p.id AND s.status = 'passed') THEN 'solved'
                       WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = p.org_id AND s.learner_id = $5 AND s.problem_id = p.id) THEN 'attempted'
                  END AS status
             FROM practice_problems p CROSS JOIN LATERAL jsonb_to_record(p.question) AS x(kind text, language text, languages jsonb)
            WHERE p.org_id = $1 AND p.published
              AND (${MATCH("p", "$2", "$3")} OR lower($2) = ANY (SELECT lower(t) FROM unnest(p.tags) AS t))
         ) found
         ORDER BY rank DESC, position, created_at
         LIMIT $4`,
    params: [org, text, like, limit, learner ?? ""],
  }),
  /** LearnSearchStore.lessons */
  searchLessons: (org: string, text: string, like: string, limit: number): ReferenceQuery => ({
    text: `SELECT slug, title, text_language, translations, est_minutes FROM (
           SELECT l.slug, l.title, l.text_language, l.translations, l.est_minutes, ${RANK("l", "$2", "$3")} AS rank
             FROM prep_lessons l
            WHERE l.org_id = $1 AND l.published AND ${MATCH("l", "$2", "$3")}
         ) found
         ORDER BY rank DESC, title, slug
         LIMIT $4`,
    params: [org, text, like, limit],
  }),
  /** LearnSearchStore.patternProblems, one pattern at a time */
  patternProblems: (org: string, words: readonly string[]): ReferenceQuery => ({
    text: `SELECT count(*) AS n FROM practice_problems p
          WHERE p.org_id = $1 AND p.published AND EXISTS (SELECT 1 FROM unnest(p.tags) AS t WHERE ${TAG_SLUG} = ANY ($2::text[]))`,
    params: [org, [...words]],
  }),
  /** LearnCountsStore.counts */
  counts: (org: string): ReferenceQuery => ({
    text: `SELECT (SELECT count(*)::int FROM learners WHERE org_id = $1 AND erased_at IS NULL) AS learners,
                (SELECT count(*)::int FROM prep_plans WHERE org_id = $1) AS plans,
                (SELECT count(*)::int FROM (SELECT DISTINCT s.learner_id, s.problem_id FROM practice_submissions s JOIN practice_problems p ON p.org_id = s.org_id AND p.id = s.problem_id
                                               WHERE s.org_id = $1 AND s.status = 'passed' AND p.question->>'kind' = 'code') x) AS "problemsSolved",
                (SELECT count(*)::int FROM practice_problems p WHERE p.org_id = $1 AND p.published AND p.question->>'kind' = 'code') AS problems,
                (SELECT count(*)::int FROM prep_lessons WHERE org_id = $1 AND published) AS lessons`,
    params: [org],
  }),
  /** LearnCountsStore.topicCounts, by its rule since 24 Dec 2026: code problems, quiz questions only where there is nothing else. */
  topicCounts: (org: string, since: Date): ReferenceQuery => ({
    text: `WITH tagged AS (
           SELECT DISTINCT p.id, trim(both '-' from regexp_replace(lower(trim(t.tag)), '[^a-z0-9]+', '-', 'g')) AS tag
             FROM practice_problems p CROSS JOIN LATERAL unnest(p.tags) AS t(tag)
            WHERE p.org_id = $1 AND p.published
              AND (p.question->>'kind' = 'code' OR NOT EXISTS (SELECT 1 FROM practice_problems c WHERE c.org_id = $1 AND c.published AND c.question->>'kind' = 'code'))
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
    params: [org, since.toISOString()],
  }),
  /** LearnCatalogStore.headline */
  headline: (org: string): ReferenceQuery => ({
    text: `SELECT (SELECT count(*)::int FROM learners WHERE org_id = $1 AND erased_at IS NULL) AS learners,
                (SELECT count(*)::int FROM practice_problems p WHERE p.org_id = $1 AND p.published AND p.question->>'kind' = 'code') AS problems,
                (SELECT count(*)::int FROM prep_lessons WHERE org_id = $1 AND published) AS lessons`,
    params: [org],
  }),
  /** PracticeStore.problemBriefs */
  problemBriefs: (org: string): ReferenceQuery => ({ text: `${BRIEF_FROM} WHERE p.org_id = $1 ORDER BY p.position, p.created_at`, params: [org] }),
  /** PracticeStore.problemBriefsByIds */
  problemBriefsByIds: (org: string, ids: readonly string[]): ReferenceQuery => ({
    text: `${BRIEF_FROM} WHERE p.org_id = $1 AND p.id = ANY($2::text[]) ORDER BY p.position, p.created_at`,
    params: [org, [...ids]],
  }),
  /** PracticeStore.problemTitles and PrepStore.lessonTitles */
  titles: (table: "practice_problems" | "prep_lessons", org: string): ReferenceQuery => ({
    text: `SELECT id, text_language, translations->$2->>'title' AS t0, translations->$3->>'title' AS t1 FROM ${table} WHERE org_id = $1`,
    params: [org, "en", "hi-Latn"],
  }),
  /** PrepStore.lessons, what the lists of lessons read */
  lessons: (org: string): ReferenceQuery => ({
    text: `SELECT id, slug, title, body, video_url, est_minutes, published, updated_at FROM prep_lessons WHERE org_id = $1 ORDER BY title LIMIT 5000`,
    params: [org],
  }),
  /** PrepStore.lessonQuizCounts */
  lessonQuizCounts: (org: string): ReferenceQuery => ({
    text: `SELECT q.lesson_id, count(*)::int AS n
           FROM prep_lesson_quiz q
           JOIN practice_problems p ON p.org_id = q.org_id AND p.id = q.problem_id
          WHERE q.org_id = $1 AND p.published AND p.question->>'kind' IN ('mcq', 'numeric')
          GROUP BY q.lesson_id`,
    params: [org],
  }),
} as const;
