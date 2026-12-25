WITH d AS (
  SELECT customer_id, date(ordered_at) AS day,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY ordered_at, order_id) AS rn,
         LEAD(date(ordered_at)) OVER (PARTITION BY customer_id ORDER BY ordered_at, order_id) AS next_day
  FROM food_orders
  WHERE status = 'delivered' AND customer_id IS NOT NULL
)
SELECT substr(day, 1, 7) AS cohort_month,
       COUNT(*) AS customers,
       SUM(CASE WHEN next_day <= date(day, '+7 days') THEN 1 ELSE 0 END) AS repeaters,
       ROUND(100.0 * SUM(CASE WHEN next_day <= date(day, '+7 days') THEN 1 ELSE 0 END) / COUNT(*), 1) AS repeat_pct
FROM d
WHERE rn = 1
  AND date(day, 'start of month', '+1 month', '+6 days') <= (SELECT report_date FROM report_run)
GROUP BY substr(day, 1, 7)
ORDER BY cohort_month;
