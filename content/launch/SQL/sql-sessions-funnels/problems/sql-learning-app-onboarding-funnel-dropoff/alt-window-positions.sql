WITH
gaps AS (
  SELECT event_id, learner_id, step, happened_at,
         CASE WHEN strftime('%s', happened_at)
                   - strftime('%s', LAG(happened_at) OVER w) <= 1800
              THEN 0 ELSE 1 END AS starts
  FROM onboarding_events
  WINDOW w AS (PARTITION BY learner_id ORDER BY happened_at, event_id)
),
ev AS (
  SELECT *,
         SUM(starts) OVER (PARTITION BY learner_id ORDER BY happened_at, event_id) AS sess,
         ROW_NUMBER() OVER (PARTITION BY learner_id ORDER BY happened_at, event_id) AS rn
  FROM gaps
),
a AS (
  SELECT *, MIN(CASE WHEN step = 'signup' THEN rn END) OVER (PARTITION BY learner_id, sess) AS r1
  FROM ev
),
b AS (
  SELECT *, MIN(CASE WHEN step = 'pick_goal' AND rn > r1 THEN rn END) OVER (PARTITION BY learner_id, sess) AS r2
  FROM a
),
c AS (
  SELECT *, MIN(CASE WHEN step = 'first_lesson' AND rn > r2 THEN rn END) OVER (PARTITION BY learner_id, sess) AS r3
  FROM b
),
d AS (
  SELECT *, MIN(CASE WHEN step = 'first_quiz' AND rn > r3 THEN rn END) OVER (PARTITION BY learner_id, sess) AS r4
  FROM c
),
deepest AS (
  SELECT learner_id,
         MAX(CASE WHEN r4 IS NOT NULL THEN 4 WHEN r3 IS NOT NULL THEN 3
                  WHEN r2 IS NOT NULL THEN 2 WHEN r1 IS NOT NULL THEN 1 ELSE 0 END) AS depth
  FROM d
  GROUP BY learner_id
),
totals AS (
  SELECT COUNT(CASE WHEN depth >= 1 THEN 1 END) AS n1,
         COUNT(CASE WHEN depth >= 2 THEN 1 END) AS n2,
         COUNT(CASE WHEN depth >= 3 THEN 1 END) AS n3,
         COUNT(CASE WHEN depth >= 4 THEN 1 END) AS n4
  FROM deepest
),
funnel AS (
  SELECT 1 AS step_no, 'signup' AS step, n1 AS reached, n1 - n2 AS dropped FROM totals
  UNION ALL SELECT 2, 'pick_goal', n2, n2 - n3 FROM totals
  UNION ALL SELECT 3, 'first_lesson', n3, n3 - n4 FROM totals
  UNION ALL SELECT 4, 'first_quiz', n4, NULL FROM totals
)
SELECT step_no, step, reached, dropped,
       ROUND(100.0 * dropped / NULLIF(reached, 0), 1) AS drop_pct
FROM funnel
ORDER BY step_no;
