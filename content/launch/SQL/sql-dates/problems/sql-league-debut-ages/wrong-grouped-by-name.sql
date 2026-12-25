SELECT p.player_name, MIN(a.match_date) AS debut_on,
       strftime('%Y', MIN(a.match_date)) - strftime('%Y', p.born_on)
         - (strftime('%m-%d', MIN(a.match_date)) < strftime('%m-%d', p.born_on)) AS debut_age
FROM players p
JOIN appearances a ON a.player_id = p.player_id
GROUP BY p.player_name
ORDER BY debut_age IS NULL, debut_age, debut_on, p.player_id;
