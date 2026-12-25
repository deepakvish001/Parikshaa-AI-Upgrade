SELECT o.supplier_id,
       COUNT(*) AS orders,
       SUM(c.contract_id IS NULL) AS unpriced_orders,
       COALESCE(SUM(o.qty * c.unit_price), 0) AS contract_value
FROM purchase_orders AS o
LEFT JOIN contracts AS c
  ON c.supplier_id = o.supplier_id
 AND c.part_code = o.part_code
 AND o.ordered_on >= c.valid_from
 AND (c.valid_to IS NULL OR o.ordered_on <= c.valid_to)
GROUP BY o.supplier_id
ORDER BY contract_value DESC, o.supplier_id;
