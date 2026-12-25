SELECT o.order_id, o.city,
       COUNT(*) AS priced_lines,
       SUM(i.quantity * cp.price) AS bill
FROM orders AS o
JOIN order_items AS i ON i.order_id = o.order_id
LEFT JOIN city_prices AS cp
  ON cp.product_id = i.product_id
 AND cp.city = o.city
GROUP BY o.order_id, o.city
ORDER BY bill DESC, o.order_id;
