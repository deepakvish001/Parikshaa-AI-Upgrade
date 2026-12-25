SELECT p.parcel_id, p.city, p.booked_on
FROM parcels AS p
WHERE p.is_cancelled = 0
  AND NOT EXISTS (
    SELECT 1 FROM scans AS s
    WHERE s.parcel_id = p.parcel_id AND s.scan_type = 'delivered'
  )
ORDER BY p.booked_on, p.parcel_id;
