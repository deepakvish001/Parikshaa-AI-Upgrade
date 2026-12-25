SELECT p.player_id, p.name, i.match_date, i.runs
FROM innings AS i
JOIN players AS p ON p.player_id = i.player_id
WHERE i.runs IS NOT NULL
  AND i.match_date = (SELECT MAX(j.match_date) FROM innings AS j WHERE j.player_id = i.player_id AND j.runs IS NOT NULL)
ORDER BY p.player_id;
