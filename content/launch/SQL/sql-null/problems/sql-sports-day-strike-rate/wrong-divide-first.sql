SELECT player_id, player,
       ROUND(runs / NULLIF(balls, 0) * 100, 2) AS strike_rate
FROM innings
ORDER BY player_id;
