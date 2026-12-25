WITH totals AS (
  SELECT r.city, r.name, SUM(o.amount) AS earnings
  FROM restaurants r
  JOIN orders o ON o.restaurant_id = r.restaurant_id AND o.status = 'delivered'
  GROUP BY r.restaurant_id, r.city, r.name
),
best AS (
  SELECT city, MAX(earnings) AS top FROM totals GROUP BY city
),
second AS (
  SELECT t.city, MAX(t.earnings) AS val
  FROM totals t
  JOIN best b ON b.city = t.city
  WHERE t.earnings < b.top
  GROUP BY t.city
)
SELECT c.city, t.name AS restaurant, t.earnings
FROM (SELECT DISTINCT city FROM restaurants) c
LEFT JOIN second s ON s.city = c.city
LEFT JOIN totals t ON t.city = s.city AND t.earnings = s.val
ORDER BY c.city, t.name;
