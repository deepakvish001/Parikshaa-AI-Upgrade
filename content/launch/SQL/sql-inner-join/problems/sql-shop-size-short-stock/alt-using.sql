SELECT line_id, product_id, size, quantity, stock
FROM order_lines
JOIN variants USING (product_id, size)
WHERE stock < quantity
ORDER BY line_id;
