WITH totals AS (
  SELECT r.city, r.name, COALESCE(SUM(o.amount), 0) AS earnings
  FROM restaurants r
  LEFT JOIN orders o ON o.restaurant_id = r.restaurant_id AND o.status = 'delivered'
  GROUP BY r.restaurant_id, r.city, r.name
),
ranked AS (
  SELECT city, name, earnings,
         DENSE_RANK() OVER (PARTITION BY city ORDER BY earnings DESC) AS pos
  FROM totals
),
cities AS (
  SELECT DISTINCT city FROM restaurants
)
SELECT c.city, r.name AS restaurant, r.earnings
FROM cities c
LEFT JOIN ranked r ON r.city = c.city AND r.pos = 2
ORDER BY c.city, r.name;
