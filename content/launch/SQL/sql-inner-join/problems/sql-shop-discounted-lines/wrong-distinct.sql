SELECT MIN(i.item_id) AS item_id, i.order_id, p.product_name,
       (p.list_price - i.unit_price) * i.quantity AS saved
FROM order_items AS i
JOIN products AS p ON p.product_id = i.product_id
WHERE i.unit_price < p.list_price
GROUP BY i.order_id, p.product_name, saved
ORDER BY saved DESC, item_id;
