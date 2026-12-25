WITH back AS (
  SELECT station, reading_date, max_temp,
         LAG(max_temp, 1) OVER (PARTITION BY station ORDER BY reading_date) AS t1,
         LAG(max_temp, 2) OVER (PARTITION BY station ORDER BY reading_date) AS t2
  FROM weather WHERE max_temp IS NOT NULL
)
SELECT station, reading_date, max_temp
FROM back
WHERE max_temp > t1 AND t1 > t2
ORDER BY station, reading_date;
