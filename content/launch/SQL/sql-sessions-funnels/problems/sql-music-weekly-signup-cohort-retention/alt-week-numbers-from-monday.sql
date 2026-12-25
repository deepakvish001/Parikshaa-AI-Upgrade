WITH l AS (
  SELECT listener_id, date(signed_up_on, '+1 day', 'weekday 1', '-7 days') AS cohort_week
  FROM listeners
  WHERE signed_up_on IS NOT NULL
),
flags AS (
  SELECT l.cohort_week, l.listener_id,
         MAX(CASE WHEN k.n = 1 THEN 1 ELSE 0 END) AS w1,
         MAX(CASE WHEN k.n = 2 THEN 1 ELSE 0 END) AS w2,
         MAX(CASE WHEN k.n = 3 THEN 1 ELSE 0 END) AS w3
  FROM l
  LEFT JOIN (
    SELECT p.listener_id, CAST(julianday(p.played_on) - julianday(x.cohort_week) AS INTEGER) / 7 AS n
    FROM plays p
    JOIN l x ON x.listener_id = p.listener_id
    WHERE p.played_on >= x.cohort_week
  ) k ON k.listener_id = l.listener_id
  GROUP BY l.cohort_week, l.listener_id
)
SELECT cohort_week, COUNT(*) AS signups, SUM(w1) AS week1_active, SUM(w2) AS week2_active, SUM(w3) AS week3_active
FROM flags
GROUP BY cohort_week
ORDER BY cohort_week;
