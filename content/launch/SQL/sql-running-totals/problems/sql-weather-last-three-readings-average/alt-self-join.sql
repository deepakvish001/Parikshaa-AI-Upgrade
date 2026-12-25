SELECT r.station, r.read_on, r.max_temp,
       ROUND(AVG(p.max_temp), 2) AS avg_last_3
FROM readings AS r
JOIN readings AS p
  ON p.station = r.station
 AND p.read_on <= r.read_on
 AND p.max_temp IS NOT NULL
WHERE r.max_temp IS NOT NULL
  AND (SELECT COUNT(*)
       FROM readings AS m
       WHERE m.station = r.station
         AND m.max_temp IS NOT NULL
         AND m.read_on > p.read_on
         AND m.read_on <= r.read_on) < 3
GROUP BY r.station, r.read_on, r.max_temp
ORDER BY r.station, r.read_on;
