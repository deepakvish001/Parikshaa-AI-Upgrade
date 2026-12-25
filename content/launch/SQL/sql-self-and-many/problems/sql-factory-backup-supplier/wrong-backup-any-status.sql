WITH can_make AS (
  SELECT DISTINCT supplier_id, part_code
  FROM quotes
  WHERE status = 'approved' AND part_code IS NOT NULL
),
size AS (
  SELECT supplier_id, COUNT(*) AS parts
  FROM can_make
  GROUP BY supplier_id
),
common AS (
  SELECT a.supplier_id AS a_id, b.supplier_id AS b_id, COUNT(*) AS shared
  FROM can_make AS a
  JOIN (SELECT DISTINCT supplier_id, part_code FROM quotes) AS b ON b.part_code = a.part_code AND b.supplier_id <> a.supplier_id
  GROUP BY a.supplier_id, b.supplier_id
)
SELECT c.a_id AS supplier_id, sa.name AS supplier_name, c.b_id AS backup_id, sb.name AS backup_name,
       za.parts, zb.parts - za.parts AS extra_parts
FROM common AS c
JOIN size AS za ON za.supplier_id = c.a_id
JOIN size AS zb ON zb.supplier_id = c.b_id
JOIN suppliers AS sa ON sa.supplier_id = c.a_id
JOIN suppliers AS sb ON sb.supplier_id = c.b_id
WHERE c.shared = za.parts
ORDER BY c.a_id, c.b_id;
