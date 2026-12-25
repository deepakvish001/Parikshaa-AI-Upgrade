SELECT COALESCE(MIN(time_seconds), 0) AS best_time,
       COALESCE(MAX(time_seconds), 0) AS worst_time,
       COUNT(*) - COUNT(time_seconds) AS no_time
FROM results
WHERE event = '100 m';
