SELECT bill_no, meter_no, date(due_on, '+7 days') AS last_safe_day,
       CAST(julianday(COALESCE(paid_on, '2026-04-15')) - julianday(date(due_on, '+7 days')) AS INTEGER) AS days_over
FROM bills
WHERE COALESCE(paid_on, '2026-04-15') >= date(due_on, '+7 days')
ORDER BY days_over DESC, bill_no;
