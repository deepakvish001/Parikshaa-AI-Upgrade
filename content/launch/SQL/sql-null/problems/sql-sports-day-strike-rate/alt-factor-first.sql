SELECT player_id, player,
       ROUND(100.0 * runs / NULLIF(balls, 0), 2) AS strike_rate
FROM innings
ORDER BY player_id;
