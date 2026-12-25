SELECT order_id, item, price - COALESCE(discount, 0) AS payable
FROM orders
WHERE price - COALESCE(discount, 0) >= 50
ORDER BY order_id;
