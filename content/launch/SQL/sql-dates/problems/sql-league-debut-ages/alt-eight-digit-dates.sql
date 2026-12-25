SELECT player_name, debut_on,
       (CAST(strftime('%Y%m%d', debut_on) AS INTEGER) - CAST(strftime('%Y%m%d', born_on) AS INTEGER)) / 10000 AS debut_age
FROM (
  SELECT p.player_id, p.player_name, p.born_on,
         (SELECT MIN(a.match_date) FROM appearances a WHERE a.player_id = p.player_id) AS debut_on
  FROM players p
)
WHERE debut_on IS NOT NULL
ORDER BY debut_age NULLS LAST, debut_on, player_id;
