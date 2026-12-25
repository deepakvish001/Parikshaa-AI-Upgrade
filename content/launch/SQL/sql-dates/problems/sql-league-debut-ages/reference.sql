WITH debut AS (
  SELECT player_id, MIN(match_date) AS debut_on
  FROM appearances
  GROUP BY player_id
)
SELECT p.player_name, d.debut_on,
       strftime('%Y', d.debut_on) - strftime('%Y', p.born_on)
         - (strftime('%m-%d', d.debut_on) < strftime('%m-%d', p.born_on)) AS debut_age
FROM players p
JOIN debut d ON d.player_id = p.player_id
ORDER BY debut_age IS NULL, debut_age, d.debut_on, p.player_id;
