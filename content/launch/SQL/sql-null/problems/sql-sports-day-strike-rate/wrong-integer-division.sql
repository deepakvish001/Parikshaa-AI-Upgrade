SELECT player_id, player,
       ROUND(runs * 100 / NULLIF(balls, 0), 2) AS strike_rate
FROM innings
ORDER BY player_id;
