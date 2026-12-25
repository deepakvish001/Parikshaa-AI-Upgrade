WITH totals AS (
  SELECT team, player, SUM(runs) AS runs
  FROM innings
  WHERE runs IS NOT NULL
  GROUP BY team, player
),
walk AS (
  SELECT team, player, runs,
         SUM(runs) OVER (PARTITION BY team ORDER BY runs DESC) AS running,
         SUM(runs) OVER (PARTITION BY team, runs) AS level_runs,
         SUM(runs) OVER (PARTITION BY team) AS team_runs
  FROM totals
)
SELECT team, player, runs, ROUND(100.0 * running / team_runs, 1) AS cum_pct
FROM walk
WHERE 5 * (running - level_runs) < 4 * team_runs
ORDER BY team, runs DESC, player;
