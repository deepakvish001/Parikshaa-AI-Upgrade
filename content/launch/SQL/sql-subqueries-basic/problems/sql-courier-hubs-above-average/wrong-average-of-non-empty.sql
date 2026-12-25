SELECT h.hub_id, h.hub_name, COUNT(*) AS parcel_count
FROM hubs AS h
JOIN parcels AS p ON p.hub_id = h.hub_id
GROUP BY h.hub_id, h.hub_name
HAVING COUNT(*) > (
  SELECT AVG(n)
  FROM (
    SELECT COUNT(*) AS n
    FROM parcels
    WHERE hub_id IS NOT NULL
    GROUP BY hub_id
  )
)
ORDER BY parcel_count DESC, h.hub_id;
