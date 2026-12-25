WITH RECURSIVE cal(d) AS (
  SELECT starts_on FROM season
  UNION ALL
  SELECT date(d, '+1 day') FROM cal, season WHERE d < season.ends_on
),
busy AS (
  SELECT DISTINCT ground, played_on FROM matches
),
free AS (
  SELECT g.ground, c.d,
         julianday(c.d) - ROW_NUMBER() OVER (PARTITION BY g.ground ORDER BY c.d) AS grp
  FROM grounds AS g
  CROSS JOIN cal AS c
  LEFT JOIN busy AS b ON b.ground = g.ground AND b.played_on = c.d
  WHERE b.ground IS NULL
),
runs AS (
  SELECT ground, COUNT(*) AS len, MIN(d) AS f, MAX(d) AS t
  FROM free
  GROUP BY ground, grp
),
ranked AS (
  SELECT ground, len, f, t,
         ROW_NUMBER() OVER (PARTITION BY ground ORDER BY len DESC, f) AS pick
  FROM runs
)
SELECT g.ground, COALESCE(r.len, 0) AS idle_days, r.f AS idle_from, r.t AS idle_to
FROM grounds AS g
LEFT JOIN ranked AS r ON r.ground = g.ground AND r.pick = 1
ORDER BY idle_days DESC, g.ground;
