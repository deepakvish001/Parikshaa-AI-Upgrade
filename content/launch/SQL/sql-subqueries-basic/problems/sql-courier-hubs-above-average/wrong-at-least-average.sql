SELECT h.hub_id, h.hub_name, COUNT(*) AS parcel_count
FROM hubs AS h
JOIN parcels AS p ON p.hub_id = h.hub_id
GROUP BY h.hub_id, h.hub_name
HAVING COUNT(*) >= (
  SELECT COUNT(hub_id) * 1.0 / (SELECT COUNT(*) FROM hubs)
  FROM parcels
)
ORDER BY parcel_count DESC, h.hub_id;
