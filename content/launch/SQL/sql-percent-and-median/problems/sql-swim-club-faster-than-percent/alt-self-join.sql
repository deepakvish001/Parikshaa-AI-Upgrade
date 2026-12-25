WITH best AS (
  SELECT s.age_group, s.swimmer_id, s.name, MIN(w.time_ms) AS best_ms
  FROM swimmers AS s
  JOIN swims AS w ON w.swimmer_id = s.swimmer_id
  WHERE w.time_ms IS NOT NULL
  GROUP BY s.swimmer_id
)
SELECT a.age_group, a.swimmer_id, a.name, a.best_ms,
       ROUND(100.0 * SUM(b.best_ms > a.best_ms) / NULLIF(COUNT(*) - 1, 0), 1) AS beats_pct
FROM best AS a
JOIN best AS b ON b.age_group = a.age_group
GROUP BY a.swimmer_id
ORDER BY a.age_group, a.best_ms, a.swimmer_id;
