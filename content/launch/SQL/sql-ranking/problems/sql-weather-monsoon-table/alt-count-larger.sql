WITH totals AS (
  SELECT s.district, s.station_id, s.station,
         COALESCE((SELECT SUM(r.rain_mm) FROM readings AS r
                   WHERE r.station_id = s.station_id
                     AND r.read_on >= '2026-06-01' AND r.read_on < '2026-10-01'), 0) AS total_mm
  FROM stations AS s
)
SELECT t.district, t.station_id, t.station, t.total_mm,
       1 + (SELECT COUNT(*) FROM totals AS u WHERE u.district = t.district AND u.total_mm > t.total_mm) AS district_place
FROM totals AS t
ORDER BY t.district, district_place, t.station_id;
