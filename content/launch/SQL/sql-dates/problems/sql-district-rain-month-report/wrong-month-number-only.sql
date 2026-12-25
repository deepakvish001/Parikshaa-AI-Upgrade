SELECT strftime('%Y-%m', read_on) AS month,
       COUNT(rain_mm) AS readings,
       COALESCE(SUM(rain_mm), 0) AS total_mm
FROM readings
GROUP BY strftime('%m', read_on)
ORDER BY month;
