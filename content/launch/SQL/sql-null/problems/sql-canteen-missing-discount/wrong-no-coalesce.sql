SELECT order_id, item, price - discount AS payable
FROM orders
WHERE price - discount >= 50
ORDER BY order_id;
