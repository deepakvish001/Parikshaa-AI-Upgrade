WITH monthly AS (
  SELECT user_id, strftime('%Y-%m', paid_at) AS month, SUM(amount) AS spend
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, month
),
usual AS (
  SELECT user_id, AVG(amount) AS avg_spend
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id
)
SELECT m.user_id, m.month, m.spend, ROUND(u.avg_spend, 2) AS avg_monthly
FROM monthly AS m
JOIN usual AS u ON u.user_id = m.user_id
WHERE m.spend > u.avg_spend
ORDER BY m.user_id, m.month;
