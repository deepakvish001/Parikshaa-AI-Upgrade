SELECT s.show_id, s.film,
       COALESCE(SUM(CASE
         WHEN b.seats IS NOT NULL THEN LENGTH(b.seats) - LENGTH(REPLACE(b.seats, ',', '')) + 1
         ELSE 0
       END), 0) AS seats_sold,
       s.capacity - COALESCE(SUM(CASE
         WHEN b.seats IS NOT NULL THEN LENGTH(b.seats) - LENGTH(REPLACE(b.seats, ',', '')) + 1
         ELSE 0
       END), 0) AS seats_left
FROM shows AS s
LEFT JOIN bookings AS b ON b.show_id = s.show_id
GROUP BY s.show_id, s.film, s.capacity
ORDER BY seats_left, s.show_id;
