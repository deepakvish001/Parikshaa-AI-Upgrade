WITH priced AS (
  SELECT o.supplier_id,
         (SELECT c.unit_price
          FROM contracts AS c
          WHERE c.supplier_id = o.supplier_id
            AND c.part_code = o.part_code
            AND o.ordered_on BETWEEN c.valid_from AND COALESCE(c.valid_to, '9999-12-31')) AS unit_price,
         o.qty
  FROM purchase_orders AS o
)
SELECT supplier_id,
       COUNT(*) AS orders,
       COUNT(*) - COUNT(unit_price) AS unpriced_orders,
       COALESCE(SUM(qty * unit_price), 0) AS contract_value
FROM priced
GROUP BY supplier_id
ORDER BY contract_value DESC, supplier_id;
