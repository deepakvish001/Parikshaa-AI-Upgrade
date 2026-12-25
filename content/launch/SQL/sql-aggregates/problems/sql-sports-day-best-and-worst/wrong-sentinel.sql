SELECT MIN(COALESCE(time_seconds, 100)) AS best_time,
       MAX(time_seconds) AS worst_time,
       COUNT(*) - COUNT(time_seconds) AS no_time
FROM results
WHERE event = '100 m';
