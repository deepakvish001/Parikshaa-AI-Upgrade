SELECT bill_no, meter_no, date(due_on, '+7 days') AS last_safe_day,
       CAST(julianday(paid_on) - julianday(date(due_on, '+7 days')) AS INTEGER) AS days_over
FROM bills
WHERE paid_on > date(due_on, '+7 days')
ORDER BY days_over DESC, bill_no;
