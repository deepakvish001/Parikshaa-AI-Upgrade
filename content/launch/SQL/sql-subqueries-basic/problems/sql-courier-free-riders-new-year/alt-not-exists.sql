SELECT r.rider_id, r.rider_name
FROM riders AS r
WHERE r.is_active = 1
  AND NOT EXISTS (
    SELECT 1
    FROM shifts AS s
    WHERE s.shift_date = '2026-12-31'
      AND (s.rider_id = r.rider_id OR s.helper_id = r.rider_id)
  )
ORDER BY r.rider_id;
