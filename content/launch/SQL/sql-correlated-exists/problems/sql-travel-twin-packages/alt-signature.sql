WITH cities AS (
  SELECT DISTINCT package_id, city FROM package_stops
),
ranked AS (
  SELECT package_id,
         group_concat(city, '|') OVER (PARTITION BY package_id ORDER BY city
           ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS route
  FROM cities
),
signature AS (
  SELECT p.package_id, COALESCE(r.route, '') AS route
  FROM packages p
  LEFT JOIN (SELECT DISTINCT package_id, route FROM ranked) r ON r.package_id = p.package_id
)
SELECT a.package_id AS first_id, b.package_id AS second_id
FROM signature a
JOIN signature b ON a.route = b.route AND a.package_id < b.package_id
ORDER BY first_id, second_id;
