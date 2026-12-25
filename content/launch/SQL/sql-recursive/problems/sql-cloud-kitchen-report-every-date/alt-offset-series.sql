WITH RECURSIVE nums(n, last_n) AS (
  SELECT 0, CAST(julianday(end_date) - julianday(start_date) AS INTEGER) FROM report_window
  UNION ALL
  SELECT n + 1, last_n FROM nums WHERE n < last_n
),
days AS (
  SELECT date(w.start_date, '+' || nums.n || ' days') AS day FROM nums CROSS JOIN report_window AS w
),
good AS (
  SELECT date(placed_at) AS day, order_id, amount FROM orders WHERE status = 'delivered'
)
SELECT d.day, COUNT(g.order_id) AS delivered_orders, COALESCE(SUM(g.amount), 0) AS revenue
FROM days AS d
LEFT JOIN good AS g ON g.day = d.day
GROUP BY d.day
ORDER BY d.day;
