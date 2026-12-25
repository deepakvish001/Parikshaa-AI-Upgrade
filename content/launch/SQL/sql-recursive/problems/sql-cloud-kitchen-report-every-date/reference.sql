WITH RECURSIVE days(day, last_day) AS (
  SELECT start_date, end_date FROM report_window
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
),
daily AS (
  SELECT date(placed_at) AS day, COUNT(*) AS delivered_orders, SUM(amount) AS revenue
  FROM orders
  WHERE status = 'delivered'
  GROUP BY date(placed_at)
)
SELECT d.day,
       COALESCE(x.delivered_orders, 0) AS delivered_orders,
       COALESCE(x.revenue, 0) AS revenue
FROM days AS d
LEFT JOIN daily AS x ON x.day = d.day
ORDER BY d.day;
