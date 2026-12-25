WITH pairs AS (
  SELECT c.player, c.match_date, c.match_id, c.batting_pos AS new_pos,
         (SELECT p.match_id FROM lineups p
          WHERE p.player = c.player AND (p.match_date, p.match_id) < (c.match_date, c.match_id)
          ORDER BY p.match_date DESC, p.match_id DESC
          LIMIT 1) AS prev_match
  FROM lineups c
)
SELECT q.player, q.match_date, l.batting_pos AS old_pos, q.new_pos
FROM pairs q
JOIN lineups l ON l.match_id = q.prev_match AND l.player = q.player
WHERE l.batting_pos IS NOT q.new_pos
ORDER BY q.player, q.match_date, q.match_id;
