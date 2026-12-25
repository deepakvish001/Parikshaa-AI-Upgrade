SELECT parcel_id, city, booked_on
FROM parcels
WHERE is_cancelled = 0
  AND parcel_id NOT IN (SELECT parcel_id FROM scans WHERE scan_type = 'delivered')
ORDER BY booked_on, parcel_id;
