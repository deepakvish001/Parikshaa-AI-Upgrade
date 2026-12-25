WITH src AS (
  SELECT l.station, l.day,
         (SELECT e.day
          FROM logbook AS e
          WHERE e.station = l.station AND e.temp IS NOT NULL
          ORDER BY ABS(julianday(e.day) - julianday(l.day)), e.day
          LIMIT 1) AS taken_on
  FROM logbook AS l
)
SELECT s.station, s.day, r.temp AS filled_temp, s.taken_on
FROM src AS s
LEFT JOIN logbook AS r ON r.station = s.station AND r.day = s.taken_on
ORDER BY s.station, s.day;
