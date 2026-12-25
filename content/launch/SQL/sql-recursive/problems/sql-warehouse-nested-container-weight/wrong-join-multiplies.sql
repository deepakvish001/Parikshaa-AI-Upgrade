WITH RECURSIVE inside(root_id, container_id) AS (
  SELECT container_id, container_id FROM containers WHERE parent_id IS NULL
  UNION ALL
  SELECT i.root_id, c.container_id
  FROM inside i
  JOIN containers c ON c.parent_id = i.container_id
)
SELECT r.container_id, r.label,
       COUNT(DISTINCT c.container_id) - 1 AS boxes_inside,
       SUM(c.tare_g + COALESCE(t.qty * t.unit_weight_g, 0)) AS total_weight_g,
       COUNT(t.line_id) - COUNT(t.unit_weight_g) AS unweighed_lines
FROM inside i
JOIN containers r ON r.container_id = i.root_id
JOIN containers c ON c.container_id = i.container_id
LEFT JOIN contents t ON t.container_id = c.container_id
GROUP BY r.container_id, r.label
ORDER BY total_weight_g DESC, r.container_id;
