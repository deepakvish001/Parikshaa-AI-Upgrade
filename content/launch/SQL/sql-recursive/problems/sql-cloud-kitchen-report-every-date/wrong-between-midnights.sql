WITH RECURSIVE days(day) AS (
  SELECT start_date FROM report_window
  UNION ALL
  SELECT date(day, '+1 day') FROM days, report_window WHERE day < end_date
)

SELECT d.day, COUNT(o.order_id) AS delivered_orders, COALESCE(SUM(o.amount), 0) AS revenue
FROM days AS d
LEFT JOIN orders AS o
  ON o.placed_at BETWEEN d.day || ' 00:00' AND date(d.day, '+1 day') || ' 00:00'
 AND o.status = 'delivered'
GROUP BY d.day
ORDER BY d.day;
