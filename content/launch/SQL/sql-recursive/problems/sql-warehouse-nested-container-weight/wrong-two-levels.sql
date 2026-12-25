WITH inside(root_id, container_id) AS (
  SELECT container_id, container_id FROM containers WHERE parent_id IS NULL
  UNION ALL
  SELECT parent_id, container_id FROM containers
  WHERE parent_id IN (SELECT container_id FROM containers WHERE parent_id IS NULL)
  UNION ALL
  SELECT o.container_id, b.container_id
  FROM containers o
  JOIN containers a ON a.parent_id = o.container_id
  JOIN containers b ON b.parent_id = a.container_id
  WHERE o.parent_id IS NULL
),
per_box AS (
  SELECT container_id,
         SUM(COALESCE(qty * unit_weight_g, 0)) AS goods_g,
         COUNT(*) - COUNT(unit_weight_g) AS unweighed
  FROM contents
  GROUP BY container_id
)
SELECT r.container_id, r.label,
       COUNT(*) - 1 AS boxes_inside,
       SUM(c.tare_g + COALESCE(p.goods_g, 0)) AS total_weight_g,
       SUM(COALESCE(p.unweighed, 0)) AS unweighed_lines
FROM inside i
JOIN containers r ON r.container_id = i.root_id
JOIN containers c ON c.container_id = i.container_id
LEFT JOIN per_box p ON p.container_id = c.container_id
GROUP BY r.container_id, r.label
ORDER BY total_weight_g DESC, r.container_id;
