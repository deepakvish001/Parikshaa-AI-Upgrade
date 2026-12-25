WITH base AS (
  SELECT l.learner_id, l.joined_on, r.report_date
  FROM learners l
  CROSS JOIN report r
  WHERE l.joined_on <= r.report_date
),
pieces AS (
  SELECT learner_id, date(joined_on, '-1 day') AS s, date(joined_on, '-1 day') AS e
  FROM base
  WHERE learner_id IN (SELECT learner_id FROM subscriptions)
  UNION ALL
  SELECT x.learner_id, x.starts_on, MIN(COALESCE(x.ends_on, b.report_date), b.report_date)
  FROM subscriptions x
  JOIN base b ON b.learner_id = x.learner_id
  WHERE x.starts_on <= b.report_date
  UNION ALL
  SELECT learner_id, date(report_date, '+1 day'), date(report_date, '+1 day')
  FROM base
),
reached AS (
  SELECT learner_id, s,
         MAX(e) OVER (PARTITION BY learner_id ORDER BY s, e
                      ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS reach
  FROM pieces
)
SELECT learner_id,
       date(reach, '+1 day') AS gap_start,
       date(s, '-1 day') AS gap_end,
       CAST(julianday(s) - julianday(reach) AS INTEGER) - 1 AS gap_days
FROM reached
WHERE s > date(reach, '+1 day')
ORDER BY learner_id, gap_start;
