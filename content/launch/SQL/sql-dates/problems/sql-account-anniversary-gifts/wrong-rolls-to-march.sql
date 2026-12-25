WITH next AS (
  SELECT a.account_no, a.holder, r.today, a.opened_on, n.y - CAST(strftime('%Y', a.opened_on) AS INTEGER) AS years_done,
         date(a.opened_on, '+' || (n.y - CAST(strftime('%Y', a.opened_on) AS INTEGER)) || ' years') AS due_on
  FROM accounts a CROSS JOIN run_day r
  CROSS JOIN (SELECT CAST(strftime('%Y', today) AS INTEGER) AS y FROM run_day
              UNION ALL SELECT CAST(strftime('%Y', today) AS INTEGER) + 1 FROM run_day) n
)
SELECT account_no, holder, due_on, years_done,
       CAST(julianday(due_on) - julianday(today) AS INTEGER) AS days_left
FROM next
WHERE years_done >= 1 AND julianday(due_on) - julianday(today) BETWEEN 0 AND 30
ORDER BY days_left, account_no;
