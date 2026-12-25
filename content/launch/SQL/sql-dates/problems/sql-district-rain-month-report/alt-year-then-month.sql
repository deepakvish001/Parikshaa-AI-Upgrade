WITH parts AS (
  SELECT CAST(strftime('%Y', read_on) AS INTEGER) AS y,
         CAST(strftime('%m', read_on) AS INTEGER) AS m,
         rain_mm
  FROM readings
)
SELECT printf('%04d-%02d', y, m) AS month,
       SUM(rain_mm IS NOT NULL) AS readings,
       CAST(TOTAL(rain_mm) AS INTEGER) AS total_mm
FROM parts
GROUP BY y, m
ORDER BY y, m;
