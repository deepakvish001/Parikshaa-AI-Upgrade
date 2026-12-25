SELECT x.name AS destination, m.month,
       COUNT(DISTINCT d.dep_id) AS departures,
       COALESCE(SUM(b.travellers), 0) AS travellers,
       COUNT(DISTINCT d.dep_id) - COUNT(DISTINCT b.booking_id) AS empty_departures
FROM destinations x
CROSS JOIN report_months m
LEFT JOIN departures d
  ON d.dest_id = x.dest_id AND substr(d.start_date, 1, 7) = m.month
LEFT JOIN bookings b
  ON b.dep_id = d.dep_id AND b.cancelled_on IS NULL
GROUP BY x.dest_id, x.name, m.month
ORDER BY x.name, m.month;
