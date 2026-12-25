WITH monthly AS (
  SELECT user_id, strftime('%m', paid_at) AS mm, MIN(substr(paid_at, 1, 7)) AS month, SUM(amount) AS spend
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, mm
),
usual AS (
  SELECT user_id, AVG(spend) AS avg_spend
  FROM monthly
  GROUP BY user_id
)
SELECT m.user_id, m.month, m.spend, ROUND(u.avg_spend, 2) AS avg_monthly
FROM monthly AS m
JOIN usual AS u ON u.user_id = m.user_id
WHERE m.spend > u.avg_spend
ORDER BY m.user_id, m.month;
