WITH unrenewed AS (
  SELECT contract_id FROM contracts
  WHERE ends_on BETWEEN '2028-02-01' AND '2028-03-31'
  EXCEPT
  SELECT contract_id FROM renewals
  WHERE signed_on IS NOT NULL
),
call_list AS (
  SELECT supplier_id FROM complaints
  WHERE closed_on IS NULL
  UNION ALL
  SELECT supplier_id FROM contracts
  WHERE contract_id IN (SELECT contract_id FROM unrenewed)
)
SELECT s.supplier_id, s.name
FROM call_list AS c
JOIN suppliers AS s ON s.supplier_id = c.supplier_id
ORDER BY s.name, s.supplier_id;
