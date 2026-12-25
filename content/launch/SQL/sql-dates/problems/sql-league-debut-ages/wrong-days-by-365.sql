SELECT p.player_name, MIN(a.match_date) AS debut_on,
       CAST((julianday(MIN(a.match_date)) - julianday(p.born_on)) / 365.25 AS INTEGER) AS debut_age
FROM players p
JOIN appearances a ON a.player_id = p.player_id
GROUP BY p.player_id
ORDER BY debut_age IS NULL, debut_age, debut_on, p.player_id;
