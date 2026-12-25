WITH extra AS MATERIALIZED (
  SELECT c.call_id FROM calls c
  WHERE EXISTS (
    SELECT 1 FROM calls o
    WHERE o.sim = c.sim AND o.call_id < c.call_id AND o.tower_id IS c.tower_id
      AND o.started_at = c.started_at AND o.ended_at = c.ended_at
  )
),
good AS MATERIALIZED (
  SELECT * FROM calls
  WHERE ended_at >= started_at AND call_id NOT IN (SELECT call_id FROM extra)
)
SELECT c.call_id, c.sim, 'duplicate' AS problem FROM calls c JOIN extra e ON e.call_id = c.call_id
UNION ALL
SELECT call_id, sim, 'negative-duration' FROM calls WHERE ended_at < started_at
UNION ALL
SELECT c.call_id, c.sim, 'unknown-tower' FROM calls c
LEFT JOIN towers t ON t.tower_id = c.tower_id
WHERE t.tower_id IS NULL
UNION ALL
SELECT g.call_id, g.sim, 'overlap' FROM good g
WHERE EXISTS (
  SELECT 1 FROM good p
  WHERE p.sim = g.sim AND (p.started_at, p.call_id) < (g.started_at, g.call_id) AND p.ended_at > g.started_at
)
ORDER BY call_id, problem;
