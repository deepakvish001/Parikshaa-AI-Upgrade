WITH RECURSIVE need(part_id, qty) AS (
  SELECT b.child_id, o.units * b.qty
  FROM build_orders AS o
  JOIN bom AS b ON b.parent_id = o.part_id
  UNION ALL
  SELECT b.child_id, n.qty * b.qty
  FROM need AS n
  JOIN bom AS b ON b.parent_id = n.part_id
)
SELECT p.part_id, p.name, SUM(n.qty) AS total_qty
FROM need AS n
JOIN parts AS p ON p.part_id = n.part_id
WHERE NOT EXISTS (SELECT 1 FROM bom AS b WHERE b.parent_id = n.part_id)
GROUP BY p.part_id, p.name
HAVING SUM(n.qty) > 0
ORDER BY total_qty DESC, p.part_id;
