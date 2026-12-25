SELECT supplier_id, name
FROM suppliers
WHERE supplier_id IN (SELECT supplier_id FROM complaints WHERE closed_on IS NULL)
   OR supplier_id IN (
        SELECT supplier_id FROM contracts WHERE ends_on BETWEEN '2028-02-01' AND '2028-03-31'
        EXCEPT
        SELECT k.supplier_id FROM renewals AS r
        JOIN contracts AS k ON k.contract_id = r.contract_id
        WHERE r.signed_on IS NOT NULL)
ORDER BY name, supplier_id;
