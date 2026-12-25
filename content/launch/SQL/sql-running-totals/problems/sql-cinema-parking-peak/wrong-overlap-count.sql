WITH o AS (
  SELECT a.cinema, a.in_at AS at, COUNT(*) AS cars
  FROM parking_slips AS a
  JOIN parking_slips AS b
    ON b.cinema = a.cinema
   AND (b.out_at IS NULL OR b.out_at > a.in_at)
   AND (a.out_at IS NULL OR b.in_at < a.out_at)
  GROUP BY a.slip_id
),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY cinema ORDER BY cars DESC, at) AS pick FROM o
)
SELECT cinema, cars AS peak_cars, at AS first_peak_at FROM ranked WHERE pick = 1 ORDER BY peak_cars DESC, cinema;
