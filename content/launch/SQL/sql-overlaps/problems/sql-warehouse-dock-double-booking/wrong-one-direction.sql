SELECT a.dock,
       a.booking_id AS first_booking,
       b.booking_id AS second_booking,
       CAST(ROUND((julianday(MIN(a.ends_at, b.ends_at)) - julianday(MAX(a.starts_at, b.starts_at))) * 1440) AS INTEGER) AS overlap_minutes
FROM bookings a
JOIN bookings b
  ON b.dock = a.dock
 AND b.booking_id > a.booking_id
 AND b.starts_at >= a.starts_at
 AND b.starts_at < a.ends_at
WHERE a.status IS NOT 'cancelled'
  AND b.status IS NOT 'cancelled'
ORDER BY a.dock, first_booking, second_booking;
