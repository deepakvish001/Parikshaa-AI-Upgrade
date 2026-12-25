WITH b AS (
  SELECT bill_no, meter_no, date(due_on, '+7 days') AS last_safe_day, COALESCE(paid_on, '2026-04-15') AS counted_to
  FROM bills
)
SELECT bill_no, meter_no, last_safe_day,
       strftime('%d', counted_to) - strftime('%d', last_safe_day) AS days_over
FROM b
WHERE counted_to > last_safe_day
ORDER BY days_over DESC, bill_no;
