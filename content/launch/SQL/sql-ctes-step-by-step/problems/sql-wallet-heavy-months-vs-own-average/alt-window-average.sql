WITH monthly AS (
  SELECT user_id, substr(paid_at, 1, 7) AS month, SUM(amount) AS spend
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, substr(paid_at, 1, 7)
),
marked AS (
  SELECT user_id, month, spend,
         AVG(spend) OVER (PARTITION BY user_id) AS avg_spend
  FROM monthly
)
SELECT user_id, month, spend, ROUND(avg_spend, 2) AS avg_monthly
FROM marked
WHERE spend > avg_spend
ORDER BY user_id, month;
