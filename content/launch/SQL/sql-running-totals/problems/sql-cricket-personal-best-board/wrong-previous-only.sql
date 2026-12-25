WITH card AS (
  SELECT player, match_no, played_on, runs,
         MAX(runs) OVER (PARTITION BY player ORDER BY played_on, match_no) AS best_so_far,
         MAX(runs) OVER (
           PARTITION BY player
           ORDER BY played_on, match_no
           ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
         ) AS best_before,
         LAG(runs) OVER (PARTITION BY player ORDER BY played_on, match_no) AS previous
  FROM innings
  WHERE runs IS NOT NULL
)
SELECT player, match_no, played_on, runs, best_so_far,
       CASE WHEN runs > COALESCE(previous, -1) THEN 'yes' ELSE 'no' END AS new_best
FROM card
ORDER BY player, played_on, match_no;
