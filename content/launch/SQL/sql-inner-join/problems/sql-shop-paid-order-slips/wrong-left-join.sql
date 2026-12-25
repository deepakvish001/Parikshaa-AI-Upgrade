SELECT o.order_id, c.name, c.city, o.amount
FROM orders AS o
LEFT JOIN customers AS c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
ORDER BY o.amount DESC, o.order_id DESC;
