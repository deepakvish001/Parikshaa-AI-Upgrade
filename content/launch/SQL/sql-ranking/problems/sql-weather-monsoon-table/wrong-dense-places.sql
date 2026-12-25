WITH totals AS (
  SELECT s.district, s.station_id, s.station, COALESCE(SUM(r.rain_mm), 0) AS total_mm
  FROM stations AS s
  LEFT JOIN readings AS r ON r.station_id = s.station_id
    AND r.read_on BETWEEN '2026-06-01' AND '2026-09-30'
  GROUP BY s.district, s.station_id, s.station
)
SELECT district, station_id, station, total_mm,
       DENSE_RANK() OVER (PARTITION BY district ORDER BY total_mm DESC) AS district_place
FROM totals
ORDER BY district, district_place, station_id;
