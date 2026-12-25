SELECT product_id, name, price
FROM products
WHERE listed = 1
  AND price > (SELECT AVG(price) FROM products)
ORDER BY price DESC, product_id;
