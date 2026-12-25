SELECT parcel_id,
       (SELECT hub_name FROM hubs WHERE hub_id = p.from_hub) AS from_name,
       (SELECT hub_name FROM hubs WHERE hub_id = p.to_hub) AS to_name
FROM parcels AS p
WHERE weight_g >= 1000
  AND (SELECT city FROM hubs WHERE hub_id = p.from_hub)
      <> (SELECT city FROM hubs WHERE hub_id = p.to_hub)
ORDER BY parcel_id;
