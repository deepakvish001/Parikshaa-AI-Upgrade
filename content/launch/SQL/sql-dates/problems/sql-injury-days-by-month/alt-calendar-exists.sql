WITH RECURSIVE span(first_day, last_day) AS (
  SELECT MIN(i.out_from), r.as_of FROM injuries i CROSS JOIN report r
  GROUP BY r.as_of HAVING MIN(i.out_from) <= r.as_of
),
calendar(day, last_day) AS (
  SELECT first_day, last_day FROM span
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM calendar WHERE day < last_day
),
players AS (SELECT DISTINCT player FROM injuries)
SELECT p.player, substr(c.day, 1, 7) AS month, COUNT(*) AS days_out
FROM players p CROSS JOIN calendar c
WHERE EXISTS (
  SELECT 1 FROM injuries i
  WHERE i.player = p.player AND c.day >= i.out_from
    AND (i.back_on IS NULL OR c.day < i.back_on)
)
GROUP BY p.player, month
ORDER BY p.player, month;
