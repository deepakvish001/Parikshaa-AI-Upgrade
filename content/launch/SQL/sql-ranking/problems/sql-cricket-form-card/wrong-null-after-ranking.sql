WITH ranked AS (
  SELECT player_id, match_date, runs,
         ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY match_date DESC, innings_id DESC) AS rn
  FROM innings
)
SELECT p.player_id, p.name, r.match_date, r.runs
FROM ranked AS r
JOIN players AS p ON p.player_id = r.player_id
WHERE r.rn = 1 AND r.runs IS NOT NULL
ORDER BY p.player_id;
