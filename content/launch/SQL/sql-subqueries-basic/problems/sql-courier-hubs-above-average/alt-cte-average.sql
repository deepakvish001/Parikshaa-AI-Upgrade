WITH load AS (
  SELECT h.hub_id, h.hub_name, COUNT(p.parcel_id) AS parcel_count
  FROM hubs AS h
  LEFT JOIN parcels AS p ON p.hub_id = h.hub_id
  GROUP BY h.hub_id, h.hub_name
)
SELECT hub_id, hub_name, parcel_count
FROM load
WHERE parcel_count > (SELECT AVG(parcel_count) FROM load)
ORDER BY parcel_count DESC, hub_id;
