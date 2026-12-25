WITH RECURSIVE
monthly AS (
  SELECT user_id, date(paid_on, 'start of month') AS m, SUM(amount) AS total
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, m
),
span AS (
  SELECT u.user_id, u.name, date(u.signed_up_on, 'start of month') AS first_m, MAX(mo.m) AS last_m
  FROM users u
  JOIN monthly mo ON mo.user_id = u.user_id
  GROUP BY u.user_id, u.name, first_m
),
cal(user_id, m, last_m) AS (
  SELECT user_id, first_m, last_m FROM span
  UNION ALL
  SELECT user_id, date(m, '+1 month'), last_m FROM cal WHERE m < last_m
)
SELECT s.user_id, s.name, COUNT(*) AS months, MAX(mo.total) AS latest_total
FROM span s
JOIN cal c ON c.user_id = s.user_id
LEFT JOIN monthly mo ON mo.user_id = c.user_id AND mo.m = c.m
LEFT JOIN monthly pm ON pm.user_id = c.user_id AND pm.m = date(c.m, '-1 month')
GROUP BY s.user_id, s.name, s.first_m
HAVING COUNT(*) >= 2
   AND COUNT(mo.total) = COUNT(*)
   AND SUM(CASE WHEN c.m > s.first_m AND NOT COALESCE(mo.total > pm.total, 0) THEN 1 ELSE 0 END) = 0
ORDER BY s.user_id;
