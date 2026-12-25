WITH matched AS (
  SELECT o.line_id, o.order_id, o.item_id, o.qty, h.price,
         ROW_NUMBER() OVER (PARTITION BY o.line_id ORDER BY h.effective_from DESC, h.price_id DESC) AS rn
  FROM order_lines AS o
  LEFT JOIN price_history AS h
    ON h.item_id = o.item_id
   AND h.effective_from <= o.ordered_at
   AND h.price IS NOT NULL
)
SELECT line_id, order_id, item_id, qty, price AS unit_price, qty * price AS line_total
FROM matched
WHERE rn = 1
ORDER BY line_id;
