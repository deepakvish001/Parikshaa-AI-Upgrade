WITH totals AS (
  SELECT team, player, SUM(runs) AS runs
  FROM innings
  WHERE runs IS NOT NULL
  GROUP BY team, player
),
walk AS (
  SELECT t.team, t.player, t.runs,
         (SELECT SUM(a.runs) FROM totals AS a WHERE a.team = t.team AND a.runs >= t.runs) AS running,
         (SELECT COALESCE(SUM(b.runs), 0) FROM totals AS b WHERE b.team = t.team AND b.runs > t.runs) AS above,
         (SELECT SUM(c.runs) FROM totals AS c WHERE c.team = t.team) AS team_runs
  FROM totals AS t
)
SELECT team, player, runs, ROUND(100.0 * running / team_runs, 1) AS cum_pct
FROM walk
WHERE 5 * above < 4 * team_runs
ORDER BY team, runs DESC, player;
