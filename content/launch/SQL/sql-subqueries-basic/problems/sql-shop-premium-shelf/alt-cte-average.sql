WITH shelf AS (
  SELECT AVG(price) AS avg_price
  FROM products
  WHERE listed = 1
)
SELECT p.product_id, p.name, p.price
FROM products AS p
CROSS JOIN shelf AS s
WHERE p.listed = 1
  AND p.price > s.avg_price
ORDER BY p.price DESC, p.product_id;
