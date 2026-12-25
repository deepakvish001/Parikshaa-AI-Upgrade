SELECT p.parcel_id,
       o.hub_name AS from_name,
       d.hub_name AS to_name
FROM parcels AS p
JOIN hubs AS o ON o.hub_id = p.from_hub
JOIN hubs AS d ON d.hub_id = p.to_hub
WHERE p.from_hub <> p.to_hub
  AND p.weight_g >= 1000
ORDER BY p.parcel_id;
