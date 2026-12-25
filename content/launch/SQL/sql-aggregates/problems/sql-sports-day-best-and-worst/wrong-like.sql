SELECT MIN(time_seconds) AS best_time,
       MAX(time_seconds) AS worst_time,
       COUNT(*) - COUNT(time_seconds) AS no_time
FROM results
WHERE event LIKE '100%';
