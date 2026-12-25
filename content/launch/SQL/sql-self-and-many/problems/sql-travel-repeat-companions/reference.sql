SELECT p.traveller_id AS first_id, p.name AS first_name,
       q.traveller_id AS second_id, q.name AS second_name,
       COUNT(DISTINCT a.trip_id) AS trips_together
FROM trip_members a
JOIN trip_members b
  ON b.trip_id = a.trip_id AND a.traveller_id < b.traveller_id
JOIN travellers p ON p.traveller_id = a.traveller_id
JOIN travellers q ON q.traveller_id = b.traveller_id
WHERE a.cancelled_on IS NULL AND b.cancelled_on IS NULL
GROUP BY p.traveller_id, p.name, q.traveller_id, q.name
HAVING COUNT(DISTINCT a.trip_id) >= 2
ORDER BY trips_together DESC, first_id, second_id;
