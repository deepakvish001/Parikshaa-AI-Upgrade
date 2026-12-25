SELECT a.package_id AS first_id, b.package_id AS second_id
FROM packages a JOIN packages b ON a.package_id < b.package_id
WHERE (SELECT COUNT(*) FROM package_stops WHERE package_id = a.package_id)
    = (SELECT COUNT(*) FROM package_stops WHERE package_id = b.package_id)
  AND NOT EXISTS (
    SELECT 1 FROM package_stops x
    WHERE x.package_id = a.package_id
      AND NOT EXISTS (SELECT 1 FROM package_stops y
                      WHERE y.package_id = b.package_id AND y.city = x.city))
ORDER BY first_id, second_id;
