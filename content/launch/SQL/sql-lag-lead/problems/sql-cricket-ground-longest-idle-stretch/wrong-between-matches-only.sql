WITH gaps AS (
  SELECT m.ground, m.played_on AS d,
         LEAD(m.played_on) OVER (PARTITION BY m.ground ORDER BY m.played_on) AS next_d
  FROM matches AS m
  JOIN season AS s ON m.played_on BETWEEN s.starts_on AND s.ends_on
),
ranked AS (
  SELECT g.ground, x.d, x.next_d,
         CAST(julianday(x.next_d) - julianday(x.d) AS INTEGER) - 1 AS len,
         ROW_NUMBER() OVER (PARTITION BY g.ground
                            ORDER BY julianday(x.next_d) - julianday(x.d) DESC, x.d) AS pick
  FROM grounds AS g
  LEFT JOIN gaps AS x ON x.ground = g.ground AND x.next_d IS NOT NULL
)
SELECT ground,
       MAX(COALESCE(len, 0), 0) AS idle_days,
       CASE WHEN len > 0 THEN date(d, '+1 day') END AS idle_from,
       CASE WHEN len > 0 THEN date(next_d, '-1 day') END AS idle_to
FROM ranked
WHERE pick = 1
ORDER BY idle_days DESC, ground;
