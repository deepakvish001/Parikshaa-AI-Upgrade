WITH base AS (
  SELECT l.learner_id, l.joined_on, r.report_date
  FROM learners l
  CROSS JOIN report r
  WHERE l.joined_on <= r.report_date
),
candidates AS (
  SELECT learner_id, joined_on AS day
  FROM base
  UNION
  SELECT x.learner_id, date(x.ends_on, '+1 day')
  FROM subscriptions x
  JOIN base b ON b.learner_id = x.learner_id
  WHERE x.ends_on < b.report_date
),
gap_starts AS (
  SELECT c.learner_id, c.day, b.report_date
  FROM candidates c
  JOIN base b ON b.learner_id = c.learner_id
  WHERE NOT EXISTS (SELECT 1 FROM subscriptions x
                    WHERE x.learner_id = c.learner_id AND x.starts_on <= c.day
                      AND (x.ends_on IS NULL OR x.ends_on >= c.day))
),
gaps AS (
  SELECT g.learner_id, g.day AS gap_start,
         COALESCE((SELECT date(MIN(x.starts_on), '-1 day') FROM subscriptions x
                   WHERE x.learner_id = g.learner_id AND x.starts_on > g.day
                     AND x.starts_on <= g.report_date), g.report_date) AS gap_end
  FROM gap_starts g
)
SELECT learner_id, gap_start, gap_end,
       CAST(julianday(gap_end) - julianday(gap_start) AS INTEGER) + 1 AS gap_days
FROM gaps
ORDER BY learner_id, gap_start;
