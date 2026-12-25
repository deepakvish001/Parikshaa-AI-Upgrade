WITH queued AS (
  SELECT i.sku, i.batch_id, i.received_on, i.qty,
         (SELECT COALESCE(SUM(p.qty), 0) FROM inward p
          WHERE p.sku = i.sku
            AND (p.received_on < i.received_on OR (p.received_on = i.received_on AND p.batch_id < i.batch_id))) AS before_qty,
         (SELECT COALESCE(SUM(o.qty), 0) FROM outward o WHERE o.sku = i.sku) AS out_qty
  FROM inward i
)
SELECT sku, batch_id, received_on,
       CASE WHEN before_qty >= out_qty THEN qty ELSE before_qty + qty - out_qty END AS remaining_qty
FROM queued
WHERE before_qty + qty > out_qty AND qty > 0
ORDER BY sku, received_on, batch_id;
