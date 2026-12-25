SELECT l.load_id,
       r.rider_name,
       v.plate,
       l.weight_kg - v.max_kg AS excess_kg
FROM loads AS l
JOIN roster AS s
  ON s.rider_id = l.rider_id
 AND s.work_date = l.work_date
JOIN vehicles AS v ON v.vehicle_id = s.vehicle_id
JOIN riders AS r ON r.rider_id = l.rider_id
WHERE l.weight_kg >= v.max_kg
ORDER BY excess_kg DESC, l.load_id;
