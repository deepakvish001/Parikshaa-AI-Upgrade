SELECT supplier_id, name
FROM suppliers
WHERE supplier_id IN (
  SELECT supplier_id FROM deliveries
  WHERE accepted_qty > 0 AND delivered_on >= '2028-01-01' AND delivered_on < '2028-02-01'
  INTERSECT
  SELECT supplier_id FROM deliveries
  WHERE accepted_qty > 0 AND delivered_on >= '2028-02-01' AND delivered_on < '2028-03-01'
  INTERSECT
  SELECT supplier_id FROM deliveries
  WHERE accepted_qty > 0 AND delivered_on >= '2028-03-01' AND delivered_on < '2028-04-01'
)
ORDER BY name, supplier_id;
