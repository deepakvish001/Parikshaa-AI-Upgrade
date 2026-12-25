WITH RECURSIVE
ok AS (
  SELECT user_id, date(paid_on, 'start of month') AS m
  FROM payments
  WHERE status = 'success'
),
firsts AS (
  SELECT user_id, MIN(m) AS cohort_m FROM ok GROUP BY user_id
),
months(m) AS (
  SELECT MIN(m) FROM ok
  UNION ALL
  SELECT date(m, '+1 month') FROM months WHERE m < (SELECT MAX(m) FROM ok)
),
grid AS (
  SELECT f.cohort_m, months.m, f.user_id
  FROM firsts f
  JOIN months ON months.m >= f.cohort_m
),
counted AS (
  SELECT g.cohort_m, g.m,
         COUNT(DISTINCT o.user_id) AS active_users,
         COUNT(DISTINCT g.user_id) AS size
  FROM grid g
  LEFT JOIN ok o ON o.user_id = g.user_id AND o.m = g.m
  GROUP BY g.cohort_m, g.m
)
SELECT strftime('%Y-%m', cohort_m) AS cohort,
       (strftime('%Y', m) - strftime('%Y', cohort_m)) * 12 + strftime('%m', m) - strftime('%m', cohort_m) AS months_since,
       active_users,
       ROUND(100.0 * active_users / size, 1) AS retention_pct
FROM counted
ORDER BY cohort, months_since;
