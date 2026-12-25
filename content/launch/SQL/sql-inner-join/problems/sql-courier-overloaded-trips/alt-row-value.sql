SELECT l.load_id,
       (SELECT rider_name FROM riders WHERE rider_id = l.rider_id) AS rider_name,
       v.plate,
       l.weight_kg - v.max_kg AS excess_kg
FROM loads AS l
JOIN roster AS s ON (s.rider_id, s.work_date) = (l.rider_id, l.work_date)
JOIN vehicles AS v ON v.vehicle_id = s.vehicle_id AND l.weight_kg > v.max_kg
ORDER BY excess_kg DESC, l.load_id;
