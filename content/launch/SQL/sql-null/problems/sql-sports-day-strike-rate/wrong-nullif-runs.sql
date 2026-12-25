SELECT player_id, player,
       ROUND(NULLIF(runs, 0) * 100.0 / balls, 2) AS strike_rate
FROM innings
ORDER BY player_id;
