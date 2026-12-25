WITH RECURSIVE
paid AS (
  SELECT DISTINCT user_id,
         CAST(strftime('%Y', paid_on) AS INTEGER) * 12 + CAST(strftime('%m', paid_on) AS INTEGER) - 1 AS mno
  FROM payments
  WHERE status = 'success'
),
cohorts AS (
  SELECT user_id, MIN(mno) AS cohort_mno FROM paid GROUP BY user_id
),
sizes AS (
  SELECT cohort_mno, COUNT(*) AS size FROM cohorts GROUP BY cohort_mno
),
cells(cohort_mno, size, months_since) AS (
  SELECT cohort_mno, size, 0 FROM sizes
  UNION ALL
  SELECT cohort_mno, size, months_since + 1
  FROM cells
  WHERE cohort_mno + months_since < (SELECT MAX(p.mno) FROM paid p JOIN cohorts c ON c.user_id = p.user_id
                                      WHERE c.cohort_mno = cells.cohort_mno)
),
activity AS (
  SELECT c.cohort_mno, p.mno - c.cohort_mno AS months_since, COUNT(*) AS active_users
  FROM paid p
  JOIN cohorts c ON c.user_id = p.user_id
  GROUP BY c.cohort_mno, p.mno - c.cohort_mno
)
SELECT printf('%04d-%02d', x.cohort_mno / 12, x.cohort_mno % 12 + 1) AS cohort,
       x.months_since,
       COALESCE(a.active_users, 0) AS active_users,
       ROUND(100.0 * COALESCE(a.active_users, 0) / x.size, 1) AS retention_pct
FROM cells x
LEFT JOIN activity a ON a.cohort_mno = x.cohort_mno AND a.months_since = x.months_since
ORDER BY cohort, x.months_since;
