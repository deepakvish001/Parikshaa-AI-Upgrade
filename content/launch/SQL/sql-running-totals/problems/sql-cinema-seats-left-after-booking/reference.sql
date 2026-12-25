SELECT b.show_id, b.booking_id, b.booked_on, b.seats,
       s.hall_seats - SUM(b.seats) OVER (
         PARTITION BY b.show_id
         ORDER BY b.booked_on, b.booking_id
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS seats_left
FROM bookings AS b
JOIN shows AS s ON s.show_id = b.show_id
ORDER BY b.show_id, b.booked_on, b.booking_id;
