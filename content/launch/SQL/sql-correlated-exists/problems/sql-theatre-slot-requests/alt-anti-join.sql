SELECT r.request_id, r.theatre, r.op_date, r.starts, r.ends
FROM requests AS r
LEFT JOIN bookings AS b
  ON b.theatre = r.theatre AND b.op_date = r.op_date
 AND COALESCE(b.status, 'held') <> 'cancelled'
 AND NOT (b.ends <= r.starts OR b.starts >= r.ends)
WHERE b.booking_id IS NULL
ORDER BY r.op_date, r.theatre, r.starts, r.request_id;
