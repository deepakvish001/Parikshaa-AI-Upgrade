WITH ranked AS (
  SELECT station_id, gust_kmph,
         ROW_NUMBER() OVER (PARTITION BY station_id ORDER BY gust_kmph) AS pos,
         COUNT(*) OVER (PARTITION BY station_id) AS n
  FROM gusts
  WHERE gust_kmph IS NOT NULL
)
SELECT s.station, r.n AS readings, r.gust_kmph AS p90_gust
FROM ranked AS r
JOIN stations AS s ON s.station_id = r.station_id
WHERE r.pos = (9 * r.n + 9) / 10
ORDER BY p90_gust DESC, s.station;
