WITH known AS (
  SELECT sim, city, seen_at,
         ROW_NUMBER() OVER w AS rn,
         LAG(city) OVER w AS prev_city,
         LAG(seen_at) OVER w AS prev_at
  FROM pings
  WHERE city IS NOT NULL
  WINDOW w AS (PARTITION BY sim ORDER BY seen_at, ping_id)
),
impossible AS (
  SELECT k.sim, k.rn, date(k.seen_at) AS day,
         k.rn - ROW_NUMBER() OVER (PARTITION BY k.sim ORDER BY k.rn) AS grp
  FROM known AS k
  JOIN city_gap AS g
    ON g.city_a = MIN(k.prev_city, k.city) AND g.city_b = MAX(k.prev_city, k.city)
  WHERE (strftime('%s', k.seen_at) - strftime('%s', k.prev_at)) / 60 < g.min_minutes
),
incidents AS (
  SELECT sim, MIN(rn) - 1 AS first_rn, MAX(rn) AS last_rn
  FROM impossible
  GROUP BY sim, day
)
SELECT i.sim,
       ROW_NUMBER() OVER (PARTITION BY i.sim ORDER BY i.first_rn) AS incident_no,
       MIN(k.seen_at) AS first_seen,
       MAX(k.seen_at) AS last_seen,
       COUNT(*) AS pings,
       COUNT(DISTINCT k.city) AS cities
FROM incidents AS i
JOIN known AS k ON k.sim = i.sim AND k.rn BETWEEN i.first_rn AND i.last_rn
GROUP BY i.sim, i.first_rn
ORDER BY i.sim, incident_no;
