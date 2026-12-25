WITH best AS (
  SELECT s.age_group, s.swimmer_id, s.name, MIN(w.time_ms) AS best_ms
  FROM swimmers AS s
  JOIN swims AS w ON w.swimmer_id = s.swimmer_id
  WHERE w.time_ms IS NOT NULL
  GROUP BY s.swimmer_id
),
placed AS (
  SELECT age_group, swimmer_id, name, best_ms,
         COUNT(*) OVER (PARTITION BY age_group) - RANK() OVER (PARTITION BY age_group ORDER BY best_ms) AS slower,
         COUNT(*) OVER (PARTITION BY age_group) AS n
  FROM best
)
SELECT age_group, swimmer_id, name, best_ms,
       ROUND(100.0 * slower / NULLIF(n - 1, 0), 1) AS beats_pct
FROM placed
ORDER BY age_group, best_ms, swimmer_id;
