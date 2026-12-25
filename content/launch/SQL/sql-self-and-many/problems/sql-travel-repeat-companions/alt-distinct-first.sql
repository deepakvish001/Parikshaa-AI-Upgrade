WITH went AS (
  SELECT DISTINCT trip_id, traveller_id
  FROM trip_members
  WHERE cancelled_on IS NULL
),
pairs AS (
  SELECT a.traveller_id AS first_id, b.traveller_id AS second_id, COUNT(*) AS trips_together
  FROM went a
  JOIN went b ON b.trip_id = a.trip_id AND b.traveller_id > a.traveller_id
  GROUP BY a.traveller_id, b.traveller_id
  HAVING COUNT(*) >= 2
)
SELECT first_id, p.name AS first_name, second_id, q.name AS second_name, trips_together
FROM pairs
JOIN travellers p ON p.traveller_id = first_id
JOIN travellers q ON q.traveller_id = second_id
ORDER BY trips_together DESC, first_id, second_id;
