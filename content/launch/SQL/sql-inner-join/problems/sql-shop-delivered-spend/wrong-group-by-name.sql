SELECT MIN(c.customer_id) AS customer_id, c.name,
       SUM(i.quantity * i.unit_price) AS spent
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.customer_id
JOIN order_items AS i ON i.order_id = o.order_id
WHERE o.delivered_on IS NOT NULL
GROUP BY c.name
ORDER BY spent DESC, customer_id;
