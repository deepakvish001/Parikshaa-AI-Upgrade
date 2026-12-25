WITH live AS (
  SELECT booking_id, dock,
         CAST(strftime('%s', starts_at) AS INTEGER) / 60 AS s,
         CAST(strftime('%s', ends_at) AS INTEGER) / 60 AS e
  FROM bookings
  WHERE COALESCE(status, '') <> 'cancelled'
),
pairs AS (
  SELECT x.dock,
         MIN(x.booking_id, y.booking_id) AS first_booking,
         MAX(x.booking_id, y.booking_id) AS second_booking,
         MIN(x.e, y.e) - y.s AS overlap_minutes
  FROM live x
  JOIN live y
    ON y.dock = x.dock
   AND y.s >= x.s AND y.s < x.e
   AND (y.s > x.s OR y.booking_id > x.booking_id)
)
SELECT dock, first_booking, second_booking, overlap_minutes
FROM pairs
ORDER BY dock, first_booking, second_booking;
