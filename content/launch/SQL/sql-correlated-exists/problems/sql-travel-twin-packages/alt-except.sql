SELECT a.package_id AS first_id, b.package_id AS second_id
FROM packages a
JOIN packages b ON a.package_id < b.package_id
WHERE NOT EXISTS (
        SELECT city FROM package_stops WHERE package_id = a.package_id
        EXCEPT
        SELECT city FROM package_stops WHERE package_id = b.package_id)
  AND NOT EXISTS (
        SELECT city FROM package_stops WHERE package_id = b.package_id
        EXCEPT
        SELECT city FROM package_stops WHERE package_id = a.package_id)
ORDER BY first_id, second_id;
