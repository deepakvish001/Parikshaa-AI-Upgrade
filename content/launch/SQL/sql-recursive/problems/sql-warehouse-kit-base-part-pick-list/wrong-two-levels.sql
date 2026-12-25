WITH l0 AS (SELECT part_id, units AS qty FROM build_orders),
l1 AS (SELECT b.child_id AS part_id, l.qty * b.qty AS qty FROM l0 AS l JOIN bom AS b ON b.parent_id = l.part_id),
l2 AS (SELECT b.child_id AS part_id, l.qty * b.qty AS qty FROM l1 AS l JOIN bom AS b ON b.parent_id = l.part_id),
need AS (SELECT * FROM l0 UNION ALL SELECT * FROM l1 UNION ALL SELECT * FROM l2)
SELECT p.part_id, p.name, SUM(n.qty) AS total_qty
FROM need AS n
JOIN parts AS p ON p.part_id = n.part_id
WHERE NOT EXISTS (SELECT 1 FROM bom AS b WHERE b.parent_id = n.part_id)
GROUP BY p.part_id, p.name
HAVING SUM(n.qty) > 0
ORDER BY total_qty DESC, p.part_id;
