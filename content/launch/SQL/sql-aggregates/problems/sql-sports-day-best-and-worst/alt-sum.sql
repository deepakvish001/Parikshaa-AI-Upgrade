SELECT MIN(time_seconds) AS best_time,
       MAX(time_seconds) AS worst_time,
       COALESCE(SUM(time_seconds IS NULL), 0) AS no_time
FROM results
WHERE event = '100 m';
