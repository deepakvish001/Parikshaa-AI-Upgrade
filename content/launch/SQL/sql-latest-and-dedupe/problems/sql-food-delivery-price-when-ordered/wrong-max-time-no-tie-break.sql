SELECT o.line_id, o.order_id, o.item_id, o.qty, h.price AS unit_price, o.qty * h.price AS line_total
FROM order_lines AS o
LEFT JOIN price_history AS h
  ON h.item_id = o.item_id
 AND h.effective_from = (
       SELECT MAX(x.effective_from)
       FROM price_history AS x
       WHERE x.item_id = o.item_id AND x.effective_from <= o.ordered_at
     )
ORDER BY o.line_id, h.price_id;
