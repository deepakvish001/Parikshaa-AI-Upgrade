WITH RECURSIVE queue AS MATERIALIZED (
  SELECT p.dock, p.parcel_id, p.weight_kg, d.capacity_kg,
         ROW_NUMBER() OVER (PARTITION BY p.dock ORDER BY p.arrived_at, p.parcel_id) AS pos
  FROM parcels p
  JOIN docks d ON d.dock = p.dock
  WHERE p.weight_kg IS NOT NULL
),
pack(dock, pos, truck_no, load_kg) AS (
  SELECT dock, pos, 1, weight_kg FROM queue WHERE pos = 1
  UNION ALL
  SELECT q.dock, q.pos,
         p.truck_no + (p.load_kg + q.weight_kg > q.capacity_kg),
         CASE WHEN p.load_kg + q.weight_kg > q.capacity_kg THEN q.weight_kg
              ELSE p.load_kg + q.weight_kg END
  FROM pack p
  JOIN queue q ON q.dock = p.dock AND q.pos = p.pos + 1
),
trucks AS (
  SELECT dock, truck_no, MIN(pos) AS first_pos, MAX(pos) AS last_pos,
         COUNT(*) AS parcels, MAX(load_kg) AS load_kg
  FROM pack
  GROUP BY dock, truck_no
  HAVING MAX(load_kg) <= (SELECT capacity_kg FROM docks d WHERE d.dock = pack.dock)
)
SELECT t.dock, t.truck_no, a.parcel_id AS first_parcel_id, b.parcel_id AS last_parcel_id, t.parcels, t.load_kg
FROM trucks t
JOIN queue a ON a.dock = t.dock AND a.pos = t.first_pos
JOIN queue b ON b.dock = t.dock AND b.pos = t.last_pos
ORDER BY t.dock, t.truck_no;
