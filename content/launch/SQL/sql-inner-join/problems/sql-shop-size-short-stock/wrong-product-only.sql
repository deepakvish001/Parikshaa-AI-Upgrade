SELECT l.line_id, l.product_id, l.size, l.quantity, v.stock
FROM order_lines AS l
JOIN variants AS v
  ON v.product_id = l.product_id
WHERE l.quantity > v.stock
ORDER BY l.line_id;
