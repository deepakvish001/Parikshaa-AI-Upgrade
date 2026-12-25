SELECT rider_id, rider_name
FROM riders
WHERE rider_id IN (
  SELECT rider_id
  FROM complaints
  WHERE kind = 'damaged'
    AND raised_at >= '2026-11-01'
    AND raised_at < '2026-12-01'
)
ORDER BY rider_name, rider_id;
