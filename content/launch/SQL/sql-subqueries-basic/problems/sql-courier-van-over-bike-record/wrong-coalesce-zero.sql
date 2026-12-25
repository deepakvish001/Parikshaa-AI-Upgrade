SELECT parcel_id, weight_g
FROM parcels
WHERE vehicle = 'van'
  AND weight_g > (
    SELECT COALESCE(MAX(weight_g), 0)
    FROM parcels
    WHERE vehicle = 'bike'
  )
ORDER BY weight_g DESC, parcel_id;
