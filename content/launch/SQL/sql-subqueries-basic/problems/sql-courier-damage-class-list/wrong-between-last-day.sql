SELECT rider_id, rider_name
FROM riders
WHERE rider_id IN (
  SELECT rider_id
  FROM complaints
  WHERE kind = 'damaged'
    AND raised_at BETWEEN '2026-11-01' AND '2026-11-30'
)
ORDER BY rider_name, rider_id;
