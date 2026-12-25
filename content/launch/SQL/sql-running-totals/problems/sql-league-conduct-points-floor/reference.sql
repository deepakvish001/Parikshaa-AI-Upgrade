WITH running AS (
  SELECT entry_id, player, season, match_day, change_pts,
         SUM(COALESCE(change_pts, 0)) OVER (
           PARTITION BY player, season
           ORDER BY match_day, entry_id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
         ) AS raw_total
  FROM conduct_log
)
SELECT player, season, entry_id, match_day, change_pts,
       raw_total - MIN(0, MIN(raw_total) OVER (
         PARTITION BY player, season
         ORDER BY match_day, entry_id
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       )) AS points
FROM running
ORDER BY player, season, match_day, entry_id;
