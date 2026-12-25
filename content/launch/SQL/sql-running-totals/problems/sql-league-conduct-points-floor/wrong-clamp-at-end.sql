SELECT player, season, entry_id, match_day, change_pts,
       MAX(0, SUM(COALESCE(change_pts, 0)) OVER (PARTITION BY player, season ORDER BY match_day, entry_id ROWS UNBOUNDED PRECEDING)) AS points
FROM conduct_log
ORDER BY player, season, match_day, entry_id;
