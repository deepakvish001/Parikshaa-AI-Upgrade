SELECT b.show_id, b.booking_id, b.booked_on, b.seats,
       s.hall_seats - SUM(p.seats) AS seats_left
FROM bookings AS b
JOIN shows AS s ON s.show_id = b.show_id
JOIN bookings AS p
  ON p.show_id = b.show_id
 AND (p.booked_on, p.booking_id) <= (b.booked_on, b.booking_id)
GROUP BY b.booking_id, b.show_id, b.booked_on, b.seats, s.hall_seats
ORDER BY b.show_id, b.booked_on, b.booking_id;
