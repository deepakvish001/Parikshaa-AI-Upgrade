WITH RECURSIVE edges(src, dst) AS (
  SELECT tower_a, tower_b FROM links WHERE status = 'up'
  UNION
  SELECT tower_b, tower_a FROM links WHERE status = 'up'
),
walk(start_id, at_id, steps) AS (
  SELECT tower_id, tower_id, 0 FROM towers
  UNION
  SELECT w.start_id, e.dst, w.steps + 1
  FROM walk w
  JOIN edges e ON e.src = w.at_id
  WHERE w.steps + 1 < (SELECT COUNT(*) FROM towers)
)
SELECT t.tower_id, t.name,
       MIN(CASE WHEN g.is_gateway = 1 THEN w.steps END) AS hops
FROM towers t
JOIN walk w ON w.start_id = t.tower_id
JOIN towers g ON g.tower_id = w.at_id
GROUP BY t.tower_id, t.name
ORDER BY hops IS NULL, hops, t.tower_id;
