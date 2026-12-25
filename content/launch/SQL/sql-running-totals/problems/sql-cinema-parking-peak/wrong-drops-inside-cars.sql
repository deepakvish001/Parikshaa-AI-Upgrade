WITH events AS (
  SELECT cinema, in_at AS at, 1 AS step FROM parking_slips WHERE out_at IS NOT NULL
  UNION ALL
  SELECT cinema, out_at, -1 FROM parking_slips WHERE out_at IS NOT NULL
),
inside AS (
  SELECT cinema, at, SUM(step) OVER (PARTITION BY cinema ORDER BY at, step ROWS UNBOUNDED PRECEDING) AS cars FROM events
),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY cinema ORDER BY cars DESC, at) AS pick FROM inside
)
SELECT cinema, cars AS peak_cars, at AS first_peak_at FROM ranked WHERE pick = 1 ORDER BY peak_cars DESC, cinema;
