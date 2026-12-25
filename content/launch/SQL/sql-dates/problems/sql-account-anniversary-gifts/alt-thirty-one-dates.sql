WITH RECURSIVE window_days(day, k) AS (
  SELECT today, 0 FROM run_day
  UNION ALL
  SELECT date(day, '+1 day'), k + 1 FROM window_days WHERE k < 30
)
SELECT a.account_no, a.holder, w.day AS due_on,
       CAST(substr(w.day, 1, 4) AS INTEGER) - CAST(substr(a.opened_on, 1, 4) AS INTEGER) AS years_done,
       w.k AS days_left
FROM accounts a
JOIN window_days w
  ON substr(w.day, 6) = substr(a.opened_on, 6)
  OR (substr(a.opened_on, 6) = '02-29'
      AND substr(w.day, 6) = '02-28'
      AND strftime('%m-%d', w.day, '+1 day') = '03-01')
WHERE substr(w.day, 1, 4) > substr(a.opened_on, 1, 4)
ORDER BY days_left, a.account_no;
