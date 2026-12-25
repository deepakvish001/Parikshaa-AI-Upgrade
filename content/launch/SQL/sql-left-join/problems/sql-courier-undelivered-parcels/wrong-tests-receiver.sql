SELECT p.parcel_id, p.city, p.booked_on
FROM parcels AS p
LEFT JOIN scans AS s
  ON s.parcel_id = p.parcel_id
 AND s.scan_type = 'delivered'
WHERE p.is_cancelled = 0
  AND s.received_by IS NULL
ORDER BY p.booked_on, p.parcel_id;
