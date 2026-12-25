WITH RECURSIVE queue AS MATERIALIZED (
  SELECT p.dock, p.parcel_id, p.weight_kg, d.capacity_kg,
         ROW_NUMBER() OVER w AS pos,
         SUM(p.weight_kg) OVER w AS total_kg
  FROM parcels p
  JOIN docks d ON d.dock = p.dock
  WHERE p.weight_kg <= d.capacity_kg
  WINDOW w AS (PARTITION BY p.dock ORDER BY p.arrived_at, p.parcel_id)
),
starts(dock, truck_no, pos) AS (
  SELECT dock, 1, pos FROM queue WHERE pos = 1
  UNION ALL
  SELECT s.dock, s.truck_no + 1,
         (SELECT MIN(n.pos) FROM queue n
          WHERE n.dock = s.dock AND n.pos > s.pos
            AND n.total_kg - (f.total_kg - f.weight_kg) > f.capacity_kg)
  FROM starts s
  JOIN queue f ON f.dock = s.dock AND f.pos = s.pos
  WHERE s.pos IS NOT NULL
),
ranges AS (
  SELECT dock, truck_no, pos AS first_pos,
         LEAD(pos) OVER (PARTITION BY dock ORDER BY truck_no) AS next_pos
  FROM starts
  WHERE pos IS NOT NULL
)
SELECT g.dock, g.truck_no, a.parcel_id AS first_parcel_id, b.parcel_id AS last_parcel_id, g.parcels, g.load_kg
FROM (
  SELECT r.dock, r.truck_no, r.first_pos, MAX(q.pos) AS last_pos, COUNT(*) AS parcels, SUM(q.weight_kg) AS load_kg
  FROM ranges r
  JOIN queue q ON q.dock = r.dock AND q.pos >= r.first_pos AND (r.next_pos IS NULL OR q.pos < r.next_pos)
  GROUP BY r.dock, r.truck_no, r.first_pos
) g
JOIN queue a ON a.dock = g.dock AND a.pos = g.first_pos
JOIN queue b ON b.dock = g.dock AND b.pos = g.last_pos
ORDER BY g.dock, g.truck_no;
