WITH monthly AS (
  SELECT user_id,
         CAST(strftime('%Y', paid_on) AS INTEGER) * 12 + CAST(strftime('%m', paid_on) AS INTEGER) AS mi,
         SUM(amount) AS total
  FROM payments
  WHERE status = 'success'
  GROUP BY user_id, mi
),
compared AS (
  SELECT user_id, mi, total,
         LAG(total) OVER (PARTITION BY user_id ORDER BY mi) AS prev_total
  FROM monthly
)
SELECT u.user_id, u.name, COUNT(*) AS months, MAX(c.total) AS latest_total
FROM users u
JOIN compared c ON c.user_id = u.user_id
GROUP BY u.user_id, u.name, u.signed_up_on
HAVING COUNT(*) >= 2
   AND COUNT(*) = MAX(c.mi)
       - (CAST(strftime('%Y', u.signed_up_on) AS INTEGER) * 12 + CAST(strftime('%m', u.signed_up_on) AS INTEGER)) + 1
   AND SUM(c.total <= c.prev_total) = 0
ORDER BY u.user_id;
