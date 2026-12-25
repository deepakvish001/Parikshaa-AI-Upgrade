WITH RECURSIVE out_days(player, day, final_day) AS (
  SELECT i.player, i.out_from,
         MIN(COALESCE(date(i.back_on, '-1 day'), r.as_of), r.as_of)
  FROM injuries i CROSS JOIN report r
  WHERE i.out_from <= r.as_of
  UNION ALL
  SELECT player, date(day, '+1 day'), final_day FROM out_days WHERE day < final_day
)
SELECT player, MIN(substr(day, 1, 7)) AS month, COUNT(DISTINCT day) AS days_out
FROM out_days
GROUP BY player, strftime('%m', day)
ORDER BY player, month;
