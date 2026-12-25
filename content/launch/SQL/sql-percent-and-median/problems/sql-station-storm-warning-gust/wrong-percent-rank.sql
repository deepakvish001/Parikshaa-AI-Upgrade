WITH ranked AS (
  SELECT station_id, gust_kmph,
         PERCENT_RANK() OVER (PARTITION BY station_id ORDER BY gust_kmph) AS pr,
         COUNT(*) OVER (PARTITION BY station_id) AS n
  FROM gusts
  WHERE gust_kmph IS NOT NULL
)
SELECT s.station, r.n AS readings, MAX(r.gust_kmph) AS p90_gust
FROM ranked AS r
JOIN stations AS s ON s.station_id = r.station_id
WHERE r.pr <= 0.9
GROUP BY s.station_id, r.n
ORDER BY p90_gust DESC, s.station;
