SELECT order_id, item, COALESCE(price - discount, price) AS payable
FROM orders
WHERE COALESCE(price - discount, price) >= 50
ORDER BY order_id;
