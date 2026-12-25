WITH lines AS (
  SELECT i.order_id, o.city, i.quantity, i.product_id
  FROM order_items AS i
  JOIN orders AS o ON o.order_id = i.order_id
)
SELECT l.order_id, l.city, COUNT(cp.price) AS priced_lines,
       SUM(l.quantity * cp.price) AS bill
FROM lines AS l
JOIN city_prices AS cp USING (product_id, city)
GROUP BY l.order_id, l.city
ORDER BY bill DESC, l.order_id;
