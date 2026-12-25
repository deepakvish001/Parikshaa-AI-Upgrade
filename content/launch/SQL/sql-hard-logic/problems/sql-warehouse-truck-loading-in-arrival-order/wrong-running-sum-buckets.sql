WITH queue AS (
  SELECT p.dock, p.parcel_id, p.weight_kg,
         ROW_NUMBER() OVER w AS pos,
         (SUM(p.weight_kg) OVER w - 1) / d.capacity_kg AS bucket
  FROM parcels p
  JOIN docks d ON d.dock = p.dock
  WHERE p.weight_kg <= d.capacity_kg
  WINDOW w AS (PARTITION BY p.dock ORDER BY p.arrived_at, p.parcel_id)
),
trucks AS (
  SELECT dock, bucket, ROW_NUMBER() OVER (PARTITION BY dock ORDER BY bucket) AS truck_no,
         MIN(pos) AS first_pos, MAX(pos) AS last_pos, COUNT(*) AS parcels, SUM(weight_kg) AS load_kg
  FROM queue
  GROUP BY dock, bucket
)
SELECT t.dock, t.truck_no, a.parcel_id, b.parcel_id, t.parcels, t.load_kg
FROM trucks t
JOIN queue a ON a.dock = t.dock AND a.pos = t.first_pos
JOIN queue b ON b.dock = t.dock AND b.pos = t.last_pos
ORDER BY t.dock, t.truck_no;
