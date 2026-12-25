WITH totals AS (
  SELECT r.city, r.name, SUM(o.amount) AS money, COUNT(o.amount) AS n
  FROM restaurants AS r
  JOIN orders AS o ON o.restaurant_id = r.restaurant_id AND o.status = 'delivered'
  GROUP BY r.city, r.name
  HAVING COUNT(o.amount) > 0
),
with_city AS (
  SELECT city, name, money, n,
         SUM(money) OVER (PARTITION BY city) AS city_money,
         SUM(n) OVER (PARTITION BY city) AS city_n
  FROM totals
)
SELECT city, name AS restaurant,
       ROUND(1.0 * money / n, 2) AS avg_order,
       ROUND(1.0 * city_money / city_n, 2) AS city_avg
FROM with_city
WHERE money * city_n > city_money * n
ORDER BY city, name;
