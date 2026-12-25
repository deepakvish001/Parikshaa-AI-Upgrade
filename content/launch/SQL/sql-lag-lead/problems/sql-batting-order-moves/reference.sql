WITH back AS (
  SELECT player, match_date, match_id, batting_pos AS new_pos,
         LAG(batting_pos) OVER (PARTITION BY player ORDER BY match_date, match_id) AS old_pos,
         LAG(match_id) OVER (PARTITION BY player ORDER BY match_date, match_id) AS prev_match
  FROM lineups
)
SELECT player, match_date, old_pos, new_pos
FROM back
WHERE prev_match IS NOT NULL AND old_pos IS NOT new_pos
ORDER BY player, match_date, match_id;
