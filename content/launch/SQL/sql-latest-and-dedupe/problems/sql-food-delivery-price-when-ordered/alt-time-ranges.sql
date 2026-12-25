WITH last_entry AS (
  SELECT item_id, effective_from, price,
         ROW_NUMBER() OVER (PARTITION BY item_id, effective_from ORDER BY price_id DESC) AS rn
  FROM price_history
),
ranges AS (
  SELECT item_id, price, effective_from AS starts,
         LEAD(effective_from) OVER (PARTITION BY item_id ORDER BY effective_from) AS ends
  FROM last_entry
  WHERE rn = 1
)
SELECT o.line_id, o.order_id, o.item_id, o.qty, r.price AS unit_price, o.qty * r.price AS line_total
FROM order_lines AS o
LEFT JOIN ranges AS r
  ON r.item_id = o.item_id
 AND o.ordered_at >= r.starts
 AND (r.ends IS NULL OR o.ordered_at < r.ends)
ORDER BY o.line_id;
