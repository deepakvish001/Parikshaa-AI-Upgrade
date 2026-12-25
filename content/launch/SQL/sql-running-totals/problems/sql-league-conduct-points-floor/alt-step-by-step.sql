WITH RECURSIVE numbered AS MATERIALIZED (
  SELECT entry_id, player, season, match_day, change_pts,
         ROW_NUMBER() OVER (ORDER BY player, season, match_day, entry_id) AS rn
  FROM conduct_log
),
walk AS (
  SELECT rn, player, season, entry_id, match_day, change_pts,
         MAX(0, COALESCE(change_pts, 0)) AS points
  FROM numbered
  WHERE rn = 1
  UNION ALL
  SELECT n.rn, n.player, n.season, n.entry_id, n.match_day, n.change_pts,
         MAX(0, COALESCE(n.change_pts, 0)
                + CASE WHEN n.player = w.player AND n.season = w.season THEN w.points ELSE 0 END)
  FROM walk AS w
  JOIN numbered AS n ON n.rn = w.rn + 1
)
SELECT player, season, entry_id, match_day, change_pts, points
FROM walk
ORDER BY player, season, match_day, entry_id;
