WITH RECURSIVE out_days(player, day, final_day) AS (
  SELECT i.player, i.out_from,
         MIN(date(i.back_on, '-1 day'), r.as_of)
  FROM injuries i CROSS JOIN report r
  WHERE i.out_from <= r.as_of AND i.back_on IS NOT NULL
  UNION ALL
  SELECT player, date(day, '+1 day'), final_day FROM out_days WHERE day < final_day
)
SELECT player, strftime('%Y-%m', day) AS month, COUNT(DISTINCT day) AS days_out
FROM out_days
GROUP BY player, month
ORDER BY player, month;
