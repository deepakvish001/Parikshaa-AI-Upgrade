WITH RECURSIVE
active AS (
  SELECT DISTINCT learner_id, date(studied_on, 'start of month') AS m
  FROM study_log
  WHERE minutes > 0
),
span AS (
  SELECT MAX(m) AS last_m FROM active
),
rows_out AS (
  SELECT a.m, a.learner_id,
         CASE
           WHEN NOT EXISTS (SELECT 1 FROM active p WHERE p.learner_id = a.learner_id AND p.m < a.m) THEN 'new'
           WHEN EXISTS (SELECT 1 FROM active p WHERE p.learner_id = a.learner_id AND CAST(strftime('%m', p.m) AS INTEGER) = CAST(strftime('%m', a.m) AS INTEGER) - 1) THEN 'retained'
           ELSE 'reactivated'
         END AS status
  FROM active a
  UNION ALL
  SELECT date(a.m, '+1 month'), a.learner_id, 'churned'
  FROM active a, span
  WHERE a.m < span.last_m
    AND NOT EXISTS (SELECT 1 FROM active n WHERE n.learner_id = a.learner_id AND n.m = date(a.m, '+1 month'))
)
SELECT strftime('%Y-%m', m) AS month, learner_id, status
FROM rows_out
ORDER BY month, learner_id;
