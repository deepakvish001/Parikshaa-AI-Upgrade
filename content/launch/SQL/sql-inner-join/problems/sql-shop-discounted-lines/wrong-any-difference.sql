SELECT i.item_id, i.order_id, p.product_name,
       (p.list_price - i.unit_price) * i.quantity AS saved
FROM order_items AS i
JOIN products AS p ON p.product_id = i.product_id
WHERE i.unit_price <> p.list_price
ORDER BY saved DESC, i.item_id;
