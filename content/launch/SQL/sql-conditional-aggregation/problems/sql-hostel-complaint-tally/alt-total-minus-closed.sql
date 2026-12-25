SELECT block,
       COUNT(*) AS total,
       COUNT(*) - COUNT(CASE WHEN status = 'closed' THEN 1 END) AS pending,
       COUNT(CASE WHEN category = 'water' AND COALESCE(status, 'new') <> 'closed' THEN 1 END) AS water_pending
FROM complaints
GROUP BY block
ORDER BY block;
