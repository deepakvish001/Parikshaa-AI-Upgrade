WITH RECURSIVE base AS (
  SELECT part_id FROM parts
  WHERE part_id NOT IN (SELECT parent_id FROM bom)
),
per_unit(top_id, part_id, qty) AS (
  SELECT part_id, part_id, 1 FROM (SELECT DISTINCT part_id FROM build_orders)
  UNION ALL
  SELECT u.top_id, b.child_id, u.qty * b.qty
  FROM per_unit AS u
  JOIN bom AS b ON b.parent_id = u.part_id
),
ordered AS (
  SELECT part_id, SUM(units) AS units FROM build_orders GROUP BY part_id
)
SELECT p.part_id, p.name, SUM(u.qty * o.units) AS total_qty
FROM per_unit AS u
JOIN ordered AS o ON o.part_id = u.top_id
JOIN base AS x ON x.part_id = u.part_id
JOIN parts AS p ON p.part_id = u.part_id
GROUP BY p.part_id, p.name
HAVING SUM(u.qty * o.units) > 0
ORDER BY total_qty DESC, p.part_id;
