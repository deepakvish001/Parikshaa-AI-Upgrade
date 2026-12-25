SELECT station, read_on, max_temp, avg_last_3
FROM (
  SELECT station, read_on, max_temp,
         ROUND(AVG(max_temp) OVER (PARTITION BY station ORDER BY read_on ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS avg_last_3
  FROM readings
)
WHERE max_temp IS NOT NULL
ORDER BY station, read_on;
