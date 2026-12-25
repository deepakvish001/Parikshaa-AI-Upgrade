SELECT a.package_id AS first_id, b.package_id AS second_id
FROM package_stops a
JOIN package_stops b ON a.city = b.city AND a.package_id < b.package_id
GROUP BY a.package_id, b.package_id
HAVING COUNT(DISTINCT a.city) = (SELECT COUNT(DISTINCT city) FROM package_stops WHERE package_id = a.package_id)
   AND COUNT(DISTINCT a.city) = (SELECT COUNT(DISTINCT city) FROM package_stops WHERE package_id = b.package_id)
ORDER BY first_id, second_id;
