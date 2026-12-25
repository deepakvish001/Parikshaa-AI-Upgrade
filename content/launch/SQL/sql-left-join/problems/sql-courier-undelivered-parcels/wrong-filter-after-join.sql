SELECT DISTINCT p.parcel_id, p.city, p.booked_on
FROM parcels AS p
LEFT JOIN scans AS s ON s.parcel_id = p.parcel_id
WHERE p.is_cancelled = 0
  AND (s.scan_type IS NULL OR s.scan_type <> 'delivered')
ORDER BY p.booked_on, p.parcel_id;
