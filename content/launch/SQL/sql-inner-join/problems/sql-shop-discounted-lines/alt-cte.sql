WITH priced AS (
  SELECT i.item_id, i.order_id, p.product_name, i.quantity,
         p.list_price - i.unit_price AS off_each
  FROM products AS p
  JOIN order_items AS i ON i.product_id = p.product_id
)
SELECT item_id, order_id, product_name, off_each * quantity AS saved
FROM priced
WHERE off_each > 0
ORDER BY saved DESC, item_id;
