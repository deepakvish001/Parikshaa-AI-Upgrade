SELECT s.supplier_id, s.name
FROM suppliers AS s
WHERE EXISTS (
        SELECT 1 FROM complaints AS c
        WHERE c.supplier_id = s.supplier_id AND c.closed_on IS NULL)
   OR EXISTS (
        SELECT 1 FROM contracts AS k
        WHERE k.supplier_id = s.supplier_id
          AND k.ends_on BETWEEN '2028-02-01' AND '2028-03-31'
          AND NOT EXISTS (SELECT 1 FROM renewals AS r
                          WHERE r.contract_id = k.contract_id AND r.signed_on IS NOT NULL))
ORDER BY s.name, s.supplier_id;
