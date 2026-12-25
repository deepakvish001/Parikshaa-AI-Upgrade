WITH at_entry AS (
  SELECT a.cinema, a.in_at AS at, COUNT(DISTINCT b.slip_id) AS cars
  FROM parking_slips AS a
  JOIN parking_slips AS b
    ON b.cinema = a.cinema
   AND b.in_at <= a.in_at
   AND (b.out_at IS NULL OR b.out_at > a.in_at)
  GROUP BY a.cinema, a.in_at
),
top AS (
  SELECT cinema, MAX(cars) AS peak_cars
  FROM at_entry
  GROUP BY cinema
)
SELECT t.cinema, t.peak_cars, MIN(e.at) AS first_peak_at
FROM top AS t
JOIN at_entry AS e ON e.cinema = t.cinema AND e.cars = t.peak_cars
GROUP BY t.cinema, t.peak_cars
ORDER BY t.peak_cars DESC, t.cinema;
