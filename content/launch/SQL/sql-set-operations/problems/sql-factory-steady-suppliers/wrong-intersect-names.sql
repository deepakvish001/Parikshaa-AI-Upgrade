WITH good AS (
  SELECT s.name, d.delivered_on
  FROM suppliers AS s
  JOIN deliveries AS d ON d.supplier_id = s.supplier_id
  WHERE d.accepted_qty > 0
)
SELECT supplier_id, name
FROM suppliers
WHERE name IN (
  SELECT name FROM good WHERE delivered_on >= '2028-01-01' AND delivered_on < '2028-02-01'
  INTERSECT
  SELECT name FROM good WHERE delivered_on >= '2028-02-01' AND delivered_on < '2028-03-01'
  INTERSECT
  SELECT name FROM good WHERE delivered_on >= '2028-03-01' AND delivered_on < '2028-04-01'
)
ORDER BY name, supplier_id;
