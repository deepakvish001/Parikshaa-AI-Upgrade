WITH RECURSIVE offsets(n) AS (
  SELECT 0 FROM festival
  UNION ALL
  SELECT n + 1 FROM offsets, festival
  WHERE n < julianday(last_day) - julianday(first_day)
),
per_day AS (
  SELECT show_date, COUNT(*) AS c, SUM(tickets) AS t
  FROM shows WHERE cancelled = 0 GROUP BY show_date
)
SELECT date(f.first_day, '+' || o.n || ' days') AS day,
       COALESCE(p.c, 0) AS shows_run, COALESCE(p.t, 0) AS tickets_sold
FROM festival f
CROSS JOIN offsets o
LEFT JOIN per_day p ON p.show_date = date(f.first_day, '+' || o.n || ' days')
ORDER BY day;
