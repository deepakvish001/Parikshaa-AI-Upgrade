SELECT p.player_id, p.name, i.match_date, i.runs
FROM innings AS i
JOIN players AS p ON p.player_id = i.player_id
WHERE i.runs IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM innings AS j
    WHERE j.player_id = i.player_id
      AND j.runs IS NOT NULL
      AND (j.match_date, j.innings_id) > (i.match_date, i.innings_id)
  )
ORDER BY p.player_id;
