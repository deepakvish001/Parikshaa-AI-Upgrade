WITH marks AS (
  SELECT g.ground, date(s.starts_on, '-1 day') AS d
  FROM (SELECT DISTINCT ground FROM matches) AS g CROSS JOIN season AS s
  UNION ALL
  SELECT g.ground, date(s.ends_on, '+1 day')
  FROM (SELECT DISTINCT ground FROM matches) AS g CROSS JOIN season AS s
  UNION ALL
  SELECT m.ground, m.played_on
  FROM matches AS m
  JOIN season AS s ON m.played_on BETWEEN s.starts_on AND s.ends_on
),
gaps AS (
  SELECT ground, d,
         LEAD(d) OVER (PARTITION BY ground ORDER BY d) AS next_d
  FROM marks
),
ranked AS (
  SELECT ground, d,
         CAST(julianday(next_d) - julianday(d) AS INTEGER) - 1 AS len,
         next_d,
         ROW_NUMBER() OVER (PARTITION BY ground
                            ORDER BY julianday(next_d) - julianday(d) DESC, d) AS pick
  FROM gaps
  WHERE next_d IS NOT NULL
)
SELECT ground,
       MAX(len, 0) AS idle_days,
       CASE WHEN len > 0 THEN date(d, '+1 day') END AS idle_from,
       CASE WHEN len > 0 THEN date(next_d, '-1 day') END AS idle_to
FROM ranked
WHERE pick = 1
ORDER BY idle_days DESC, ground;
