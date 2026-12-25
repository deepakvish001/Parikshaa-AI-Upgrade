WITH RECURSIVE
active AS (
  SELECT DISTINCT learner_id, date(studied_on, 'start of month') AS m
  FROM study_log
  WHERE minutes > 0
),
months(m) AS (
  SELECT MIN(m) FROM active
  UNION ALL
  SELECT date(m, '+1 month') FROM months WHERE m < (SELECT MAX(m) FROM active)
),
firsts AS (
  SELECT learner_id, MIN(m) AS first_m FROM active GROUP BY learner_id
),
grid AS (
  SELECT f.learner_id, f.first_m, months.m, a.learner_id IS NOT NULL AS is_on
  FROM firsts f
  JOIN months ON months.m >= f.first_m
  LEFT JOIN active a ON a.learner_id = f.learner_id AND a.m = months.m
),
flagged AS (
  SELECT learner_id, first_m, m, is_on,
         LAG(is_on) OVER (PARTITION BY learner_id ORDER BY m) AS was_on
  FROM grid
)
SELECT strftime('%Y-%m', m) AS month,
       learner_id,
       CASE
         WHEN m = first_m THEN 'new'
         WHEN is_on AND was_on THEN 'retained'
         WHEN is_on THEN 'reactivated'
         ELSE 'churned'
       END AS status
FROM flagged
WHERE is_on = 1 OR was_on = 1
ORDER BY month, learner_id;
