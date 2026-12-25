WITH RECURSIVE days(day, last_day) AS (
  SELECT MIN(date(placed_at)), MAX(date(placed_at)) FROM orders WHERE status = 'delivered'
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
)
SELECT d.day, COUNT(o.order_id) AS delivered_orders, COALESCE(SUM(o.amount), 0) AS revenue
FROM days AS d
LEFT JOIN orders AS o ON date(o.placed_at) = d.day AND o.status = 'delivered'
WHERE d.day IS NOT NULL
GROUP BY d.day
ORDER BY d.day;
