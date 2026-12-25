SELECT rider_id, rider_name
FROM riders
WHERE is_active = 1
  AND rider_id NOT IN (
    SELECT rider_id
    FROM shifts
    WHERE shift_date = '2026-12-31'
  )
  AND rider_id NOT IN (
    SELECT helper_id
    FROM shifts
    WHERE shift_date = '2026-12-31'
  )
ORDER BY rider_id;
