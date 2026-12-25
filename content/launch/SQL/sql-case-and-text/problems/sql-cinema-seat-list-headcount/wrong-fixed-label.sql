SELECT s.show_id, s.film,
       COALESCE(SUM((LENGTH(b.seats) + 1) / 3), 0) AS seats_sold,
       s.capacity - COALESCE(SUM((LENGTH(b.seats) + 1) / 3), 0) AS seats_left
FROM shows AS s
LEFT JOIN bookings AS b ON b.show_id = s.show_id
GROUP BY s.show_id, s.film, s.capacity
ORDER BY seats_left, s.show_id;
