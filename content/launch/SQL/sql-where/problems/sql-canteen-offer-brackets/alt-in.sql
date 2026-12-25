SELECT item, price
FROM menu
WHERE category IN ('snack', 'drink')
  AND price <= 30
  AND in_stock = 1;
