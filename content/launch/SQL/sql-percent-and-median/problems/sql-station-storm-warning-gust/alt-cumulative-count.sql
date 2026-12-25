WITH counted AS (
  SELECT station_id, gust_kmph,
         COUNT(*) OVER (PARTITION BY station_id ORDER BY gust_kmph) AS at_most,
         COUNT(*) OVER (PARTITION BY station_id) AS n
  FROM gusts
  WHERE gust_kmph IS NOT NULL
)
SELECT s.station, c.n AS readings, MIN(c.gust_kmph) AS p90_gust
FROM counted AS c
JOIN stations AS s ON s.station_id = c.station_id
WHERE 10 * c.at_most >= 9 * c.n
GROUP BY s.station_id, c.n
ORDER BY p90_gust DESC, s.station;
