WITH running AS (
  SELECT *, SUM(COALESCE(change_pts, 0)) OVER (PARTITION BY player, season ORDER BY match_day, entry_id ROWS UNBOUNDED PRECEDING) AS t
  FROM conduct_log
)
SELECT player, season, entry_id, match_day, change_pts,
       t - MIN(t) OVER (PARTITION BY player, season ORDER BY match_day, entry_id ROWS UNBOUNDED PRECEDING) AS points
FROM running
ORDER BY player, season, match_day, entry_id;
