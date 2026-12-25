SELECT innings_id, player, runs, 'did not bat' AS tag FROM innings WHERE runs IS NULL
UNION ALL
SELECT innings_id, player, runs, 'century' FROM innings WHERE runs >= 100
UNION ALL
SELECT innings_id, player, runs, 'fifty' FROM innings WHERE runs BETWEEN 50 AND 99
UNION ALL
SELECT innings_id, player, runs, 'duck' FROM innings WHERE runs = 0 AND not_out = 0
UNION ALL
SELECT innings_id, player, runs, 'other' FROM innings
WHERE runs < 50 AND NOT (runs = 0 AND not_out = 0)
ORDER BY innings_id;
