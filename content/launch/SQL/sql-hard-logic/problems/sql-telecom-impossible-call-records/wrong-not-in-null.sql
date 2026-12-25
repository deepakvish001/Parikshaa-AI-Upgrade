WITH copies AS (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY sim, tower_id, started_at, ended_at ORDER BY call_id) AS copy_no
  FROM calls
),
timeline AS (
  SELECT call_id, sim, started_at,
         MAX(ended_at) OVER (PARTITION BY sim ORDER BY started_at, call_id
                             ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING) AS busy_until
  FROM copies
  WHERE copy_no = 1 AND ended_at >= started_at
)
SELECT call_id, sim, 'duplicate' AS problem FROM copies WHERE copy_no > 1
UNION ALL
SELECT call_id, sim, 'negative-duration' FROM calls WHERE ended_at < started_at
UNION ALL
SELECT call_id, sim, 'unknown-tower' FROM calls
WHERE tower_id NOT IN (SELECT tower_id FROM towers)
UNION ALL
SELECT call_id, sim, 'overlap' FROM timeline WHERE busy_until > started_at
ORDER BY call_id, problem;
