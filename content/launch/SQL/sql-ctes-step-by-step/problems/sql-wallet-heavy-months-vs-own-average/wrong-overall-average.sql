WITH monthly AS (
  SELECT user_id, strftime('%Y-%m', paid_at) AS month, SUM(amount) AS spend
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, month
)
SELECT user_id, month, spend,
       ROUND((SELECT AVG(spend) FROM monthly), 2) AS avg_monthly
FROM monthly
WHERE spend > (SELECT AVG(spend) FROM monthly)
ORDER BY user_id, month;
