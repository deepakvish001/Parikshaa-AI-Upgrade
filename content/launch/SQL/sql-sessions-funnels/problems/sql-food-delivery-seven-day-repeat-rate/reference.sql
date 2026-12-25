WITH d AS (
  SELECT order_id, customer_id, date(ordered_at) AS day
  FROM food_orders
  WHERE status = 'delivered' AND customer_id IS NOT NULL
),
f AS (
  SELECT customer_id, MIN(day) AS first_day
  FROM d
  GROUP BY customer_id
),
c AS (
  SELECT f.customer_id, strftime('%Y-%m', f.first_day) AS cohort_month,
         CASE WHEN COUNT(*) >= 2 THEN 1 ELSE 0 END AS repeated
  FROM f
  JOIN d ON d.customer_id = f.customer_id AND julianday(d.day) - julianday(f.first_day) <= 7
  GROUP BY f.customer_id, f.first_day
)
SELECT c.cohort_month,
       COUNT(*) AS customers,
       SUM(c.repeated) AS repeaters,
       ROUND(100.0 * SUM(c.repeated) / COUNT(*), 1) AS repeat_pct
FROM c
CROSS JOIN report_run r
WHERE date(c.cohort_month || '-01', '+1 month', '-1 day', '+7 days') <= r.report_date
GROUP BY c.cohort_month
ORDER BY c.cohort_month;
