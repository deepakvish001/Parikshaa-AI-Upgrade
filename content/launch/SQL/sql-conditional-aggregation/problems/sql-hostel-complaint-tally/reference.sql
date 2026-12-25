SELECT block,
       COUNT(*) AS total,
       SUM(CASE WHEN status IS NULL OR status <> 'closed' THEN 1 ELSE 0 END) AS pending,
       SUM(CASE WHEN category = 'water' AND (status IS NULL OR status <> 'closed') THEN 1 ELSE 0 END) AS water_pending
FROM complaints
GROUP BY block
ORDER BY block;
