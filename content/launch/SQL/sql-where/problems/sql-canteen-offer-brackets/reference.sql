SELECT item, price
FROM menu
WHERE (category = 'snack' OR category = 'drink')
  AND price <= 30
  AND in_stock = 1;
