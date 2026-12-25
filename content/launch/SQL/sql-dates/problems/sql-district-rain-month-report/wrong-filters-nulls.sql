SELECT strftime('%Y-%m', read_on) AS month,
       COUNT(*) AS readings,
       SUM(rain_mm) AS total_mm
FROM readings
WHERE rain_mm IS NOT NULL
GROUP BY month
ORDER BY month;
