WITH spell AS (
  SELECT i.player, i.out_from AS a,
         MIN(COALESCE(date(i.back_on, '-1 day'), r.as_of), r.as_of) AS b
  FROM injuries i CROSS JOIN report r
  WHERE i.out_from <= r.as_of
),
pieces(player, a, b) AS (
  SELECT player, a, MIN(b, date(a, 'start of month', '+1 month', '-1 day')) FROM spell
  UNION ALL
  SELECT player, date(b, 'start of month'), b FROM spell
  WHERE strftime('%Y-%m', a) <> strftime('%Y-%m', b)
),
days(player, day, b) AS (
  SELECT player, a, b FROM pieces
  UNION ALL
  SELECT player, date(day, '+1 day'), b FROM days WHERE day < b
)
SELECT player, strftime('%Y-%m', day) AS month, COUNT(DISTINCT day) AS days_out
FROM days
GROUP BY player, month
ORDER BY player, month;
