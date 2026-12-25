SELECT bill_no, meter_no, date(due_on, '+7 days') AS last_safe_day, gap - 7 AS days_over
FROM (
  SELECT *, CAST(julianday(IFNULL(paid_on, '2026-04-15')) - julianday(due_on) AS INTEGER) AS gap
  FROM bills
)
WHERE gap > 7
ORDER BY days_over DESC, bill_no;
