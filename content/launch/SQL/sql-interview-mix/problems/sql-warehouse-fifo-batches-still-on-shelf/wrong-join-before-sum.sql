WITH shipped AS (
  SELECT sku, SUM(qty) AS out_qty
  FROM outward
  GROUP BY sku
),
queued AS (
  SELECT i.sku, i.batch_id, i.received_on, i.qty,
         SUM(i.qty) OVER (PARTITION BY i.sku ORDER BY i.received_on, i.batch_id, o.shipment_id) AS running_qty
  FROM inward i
  LEFT JOIN outward o ON o.sku = i.sku
),
left_over AS (
  SELECT q.sku, q.batch_id, q.received_on,
         MAX(0, MIN(q.qty, q.running_qty - COALESCE(s.out_qty, 0))) AS remaining_qty
  FROM queued q
  LEFT JOIN shipped s ON s.sku = q.sku
)
SELECT sku, batch_id, received_on, remaining_qty
FROM left_over
WHERE remaining_qty > 0
ORDER BY sku, received_on, batch_id;
