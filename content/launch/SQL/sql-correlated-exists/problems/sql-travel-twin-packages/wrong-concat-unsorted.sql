WITH route AS (
  SELECT p.package_id, COALESCE(group_concat(s.city), '') AS cities
  FROM packages p LEFT JOIN package_stops s ON s.package_id = p.package_id
  GROUP BY p.package_id
)
SELECT a.package_id AS first_id, b.package_id AS second_id
FROM route a JOIN route b ON a.cities = b.cities AND a.package_id < b.package_id
ORDER BY first_id, second_id;
