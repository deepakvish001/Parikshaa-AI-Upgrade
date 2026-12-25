WITH RECURSIVE inside(root_id, container_id) AS (
  SELECT container_id, container_id FROM containers WHERE parent_id IS NULL
  UNION ALL
  SELECT i.root_id, c.container_id
  FROM inside i
  JOIN containers c ON c.parent_id = i.container_id
),
pieces AS (
  SELECT i.root_id, 1 AS box, c.tare_g AS grams, 0 AS unweighed
  FROM inside i
  JOIN containers c ON c.container_id = i.container_id
  UNION ALL
  SELECT i.root_id, 0, COALESCE(t.qty * t.unit_weight_g, 0), t.unit_weight_g IS NULL
  FROM inside i
  JOIN contents t ON t.container_id = i.container_id
)
SELECT r.container_id, r.label,
       SUM(p.box) - 1 AS boxes_inside,
       SUM(p.grams) AS total_weight_g,
       SUM(p.unweighed) AS unweighed_lines
FROM pieces p
JOIN containers r ON r.container_id = p.root_id
GROUP BY r.container_id, r.label
ORDER BY total_weight_g DESC, r.container_id;
