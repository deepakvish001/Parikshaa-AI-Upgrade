SELECT item, price
FROM menu
WHERE category <> 'meal'
  AND price <= 30
  AND in_stock = 1;
