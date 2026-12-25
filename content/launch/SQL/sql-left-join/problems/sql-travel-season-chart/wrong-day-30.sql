SELECT x.name AS destination, m.month,
       COUNT(DISTINCT d.dep_id) AS departures,
       COALESCE(SUM(b.travellers), 0) AS travellers,
       COUNT(DISTINCT CASE WHEN b.booking_id IS NULL THEN d.dep_id END) AS empty_departures
FROM destinations x
CROSS JOIN report_months m
LEFT JOIN departures d
  ON d.dest_id = x.dest_id AND d.start_date BETWEEN m.month || '-01' AND m.month || '-30'
LEFT JOIN bookings b
  ON b.dep_id = d.dep_id AND b.cancelled_on IS NULL
GROUP BY x.dest_id, x.name, m.month
ORDER BY x.name, m.month;
