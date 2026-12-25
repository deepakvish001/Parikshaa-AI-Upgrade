WITH n AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY station ORDER BY reading_date) AS seq
  FROM weather
)
SELECT c.station, c.reading_date, c.max_temp
FROM n c
JOIN n b ON b.station = c.station AND b.seq = c.seq - 1
JOIN n a ON a.station = c.station AND a.seq = c.seq - 2
WHERE c.max_temp > b.max_temp AND b.max_temp > a.max_temp
ORDER BY c.station, c.reading_date;
