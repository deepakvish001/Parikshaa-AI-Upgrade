SELECT r.rider_id, r.rider_name
FROM riders AS r
JOIN complaints AS c ON c.rider_id = r.rider_id
WHERE c.kind = 'damaged'
  AND c.raised_at >= '2026-11-01'
  AND c.raised_at < '2026-12-01'
ORDER BY r.rider_name, r.rider_id;
