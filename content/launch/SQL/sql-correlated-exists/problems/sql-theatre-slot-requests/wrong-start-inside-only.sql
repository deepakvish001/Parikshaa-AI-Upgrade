SELECT r.request_id, r.theatre, r.op_date, r.starts, r.ends
FROM requests AS r
WHERE NOT EXISTS (SELECT 1 FROM bookings AS b
                  WHERE b.theatre = r.theatre
                    AND b.op_date = r.op_date
                    AND b.status IS NOT 'cancelled'
                    AND b.starts <= r.starts
                    AND b.ends > r.starts)
ORDER BY r.op_date, r.theatre, r.starts, r.request_id;
