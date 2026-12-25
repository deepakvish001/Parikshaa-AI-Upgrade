SELECT DISTINCT r.rider_id, r.rider_name
FROM riders AS r
LEFT JOIN shifts AS s
  ON s.rider_id = r.rider_id OR s.helper_id = r.rider_id
WHERE r.is_active = 1
  AND (s.shift_id IS NULL OR s.shift_date <> '2026-12-31')
ORDER BY r.rider_id;
