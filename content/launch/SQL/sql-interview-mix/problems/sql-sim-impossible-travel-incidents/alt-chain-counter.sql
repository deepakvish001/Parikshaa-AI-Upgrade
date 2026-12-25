WITH known AS (
  SELECT ping_id, sim, city, seen_at FROM pings WHERE city IS NOT NULL
),
linked AS (
  SELECT c.ping_id, c.sim, c.city, c.seen_at,
         EXISTS (
           SELECT 1 FROM city_gap AS g
           WHERE ((g.city_a = p.city AND g.city_b = c.city) OR (g.city_a = c.city AND g.city_b = p.city))
             AND (julianday(c.seen_at) - julianday(p.seen_at)) * 1440 < g.min_minutes - 0.5
         ) AS joined
  FROM known AS c
  LEFT JOIN pings AS p ON p.ping_id = (
    SELECT x.ping_id FROM known AS x
    WHERE x.sim = c.sim AND (x.seen_at, x.ping_id) < (c.seen_at, c.ping_id)
    ORDER BY x.seen_at DESC, x.ping_id DESC
    LIMIT 1)
),
chains AS (
  SELECT sim, city, seen_at,
         SUM(1 - joined) OVER (PARTITION BY sim ORDER BY seen_at, ping_id
                               ROWS UNBOUNDED PRECEDING) AS chain
  FROM linked
),
grouped AS (
  SELECT sim, chain, MIN(seen_at) AS first_seen, MAX(seen_at) AS last_seen,
         COUNT(*) AS pings, COUNT(DISTINCT city) AS cities
  FROM chains
  GROUP BY sim, chain
  HAVING COUNT(*) > 1
)
SELECT sim,
       ROW_NUMBER() OVER (PARTITION BY sim ORDER BY chain) AS incident_no,
       first_seen, last_seen, pings, cities
FROM grouped
ORDER BY sim, incident_no;
