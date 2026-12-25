WITH years AS (
  SELECT CAST(strftime('%Y', today) AS INTEGER) AS y, today FROM run_day
  UNION ALL
  SELECT CAST(strftime('%Y', today) AS INTEGER) + 1, today FROM run_day
),
candidates AS (
  SELECT a.account_no, a.holder, t.today,
         t.y - CAST(strftime('%Y', a.opened_on) AS INTEGER) AS years_done,
         CASE
           WHEN strftime('%m-%d', a.opened_on) = '02-29'
                AND strftime('%m', t.y || '-02-29') <> '02'
             THEN t.y || '-02-28'
           ELSE t.y || substr(a.opened_on, 5)
         END AS due_on
  FROM accounts a CROSS JOIN years t
  WHERE a.opened_on IS NOT NULL
)
SELECT account_no, holder, due_on, years_done,
       CAST(julianday(due_on) - julianday(today) AS INTEGER) AS days_left
FROM candidates
WHERE years_done >= 1
  AND julianday(due_on) - julianday(today) BETWEEN 0 AND 29
ORDER BY days_left, account_no;
