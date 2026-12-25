WITH bike AS (
  SELECT MAX(weight_g) AS top_g
  FROM parcels
  WHERE vehicle = 'bike'
)
SELECT p.parcel_id, p.weight_g
FROM parcels AS p
CROSS JOIN bike AS b
WHERE p.vehicle = 'van'
  AND p.weight_g > b.top_g
ORDER BY p.weight_g DESC, p.parcel_id;
