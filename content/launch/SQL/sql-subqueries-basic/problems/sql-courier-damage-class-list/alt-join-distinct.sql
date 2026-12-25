SELECT DISTINCT r.rider_id, r.rider_name
FROM riders AS r
JOIN complaints AS c ON c.rider_id = r.rider_id
WHERE c.kind = 'damaged'
  AND date(c.raised_at) BETWEEN '2026-11-01' AND '2026-11-30'
ORDER BY r.rider_name, r.rider_id;
