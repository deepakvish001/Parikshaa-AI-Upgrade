SELECT a.package_id AS first_id, b.package_id AS second_id
FROM packages a
JOIN packages b ON a.package_id < b.package_id
WHERE NOT EXISTS (
        SELECT 1 FROM package_stops x
        WHERE x.package_id = a.package_id
          AND NOT EXISTS (SELECT 1 FROM package_stops y
                          WHERE y.package_id = b.package_id AND y.city = x.city))
  AND NOT EXISTS (
        SELECT 1 FROM package_stops y
        WHERE y.package_id = b.package_id
          AND NOT EXISTS (SELECT 1 FROM package_stops x
                          WHERE x.package_id = a.package_id AND x.city = y.city))
ORDER BY first_id, second_id;
