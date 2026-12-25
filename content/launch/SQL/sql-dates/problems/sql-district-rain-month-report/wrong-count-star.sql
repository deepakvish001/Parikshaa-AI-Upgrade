SELECT strftime('%Y-%m', read_on) AS month,
       COUNT(*) AS readings,
       COALESCE(SUM(rain_mm), 0) AS total_mm
FROM readings
GROUP BY month
ORDER BY month;
