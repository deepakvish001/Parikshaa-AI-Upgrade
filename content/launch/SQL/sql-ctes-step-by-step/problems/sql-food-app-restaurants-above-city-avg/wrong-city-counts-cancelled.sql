WITH billed AS (
  SELECT r.city, r.name, o.amount
  FROM orders AS o
  JOIN restaurants AS r ON r.restaurant_id = o.restaurant_id
  WHERE o.status = 'delivered' AND o.amount IS NOT NULL
),
per_restaurant AS (
  SELECT city, name, AVG(amount) AS avg_order
  FROM billed
  GROUP BY city, name
),
per_city AS (
  SELECT r.city, AVG(o.amount) AS city_avg
  FROM orders AS o
  JOIN restaurants AS r ON r.restaurant_id = o.restaurant_id
  GROUP BY r.city
)
SELECT p.city, p.name AS restaurant,
       ROUND(p.avg_order, 2) AS avg_order,
       ROUND(c.city_avg, 2) AS city_avg
FROM per_restaurant AS p
JOIN per_city AS c ON c.city = p.city
WHERE p.avg_order > c.city_avg
ORDER BY p.city, p.name;
