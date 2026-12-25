WITH RECURSIVE edges(src, dst) AS (
  SELECT tower_a, tower_b FROM links WHERE status = 'up'
  UNION
  SELECT tower_b, tower_a FROM links WHERE status = 'up'
),
reach(tower_id, hops) AS (
  SELECT tower_id, 0 FROM towers WHERE tower_id = (SELECT MIN(tower_id) FROM towers WHERE is_gateway = 1)
  UNION
  SELECT e.dst, r.hops + 1
  FROM reach r
  JOIN edges e ON e.src = r.tower_id
  WHERE r.hops + 1 < (SELECT COUNT(*) FROM towers)
),
best AS (
  SELECT tower_id, MIN(hops) AS hops FROM reach GROUP BY tower_id
)
SELECT t.tower_id, t.name, b.hops
FROM towers t
LEFT JOIN best b ON b.tower_id = t.tower_id
ORDER BY b.hops IS NULL, b.hops, t.tower_id;
