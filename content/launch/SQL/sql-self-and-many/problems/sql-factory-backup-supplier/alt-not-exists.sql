WITH can_make AS (
  SELECT DISTINCT supplier_id, part_code
  FROM quotes
  WHERE status = 'approved' AND part_code IS NOT NULL
),
size AS (
  SELECT supplier_id, COUNT(*) AS parts
  FROM can_make
  GROUP BY supplier_id
)
SELECT za.supplier_id, sa.name AS supplier_name, zb.supplier_id AS backup_id, sb.name AS backup_name,
       za.parts, zb.parts - za.parts AS extra_parts
FROM size AS za
JOIN size AS zb ON zb.supplier_id <> za.supplier_id
JOIN suppliers AS sa ON sa.supplier_id = za.supplier_id
JOIN suppliers AS sb ON sb.supplier_id = zb.supplier_id
WHERE NOT EXISTS (
  SELECT 1
  FROM can_make AS a
  WHERE a.supplier_id = za.supplier_id
    AND NOT EXISTS (
      SELECT 1 FROM can_make AS b
      WHERE b.supplier_id = zb.supplier_id AND b.part_code = a.part_code
    )
)
ORDER BY za.supplier_id, zb.supplier_id;
