WITH d AS (
  SELECT order_id, customer_id, date(ordered_at) AS day
  FROM food_orders
  WHERE status = 'delivered' AND customer_id IS NOT NULL
),
f AS (SELECT customer_id, MIN(day) AS first_day FROM d GROUP BY customer_id),
j AS (
  SELECT strftime('%Y-%m', f.first_day) AS cohort_month, f.customer_id, d.order_id AS again
  FROM f
  JOIN d AS one ON one.order_id = (SELECT MIN(order_id) FROM d x WHERE x.customer_id = f.customer_id AND x.day = f.first_day)
  LEFT JOIN d ON d.customer_id = f.customer_id AND d.order_id <> one.order_id
             AND julianday(d.day) - julianday(f.first_day) <= 7
)
SELECT j.cohort_month, COUNT(DISTINCT j.customer_id) AS customers, COUNT(j.again) AS repeaters,
       ROUND(100.0 * COUNT(j.again) / COUNT(DISTINCT j.customer_id), 1) AS repeat_pct
FROM j
CROSS JOIN report_run r
WHERE date(j.cohort_month || '-01', '+1 month', '-1 day', '+7 days') <= r.report_date
GROUP BY j.cohort_month
ORDER BY j.cohort_month;
