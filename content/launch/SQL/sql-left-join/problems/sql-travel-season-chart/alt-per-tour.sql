WITH per_tour AS (
  SELECT d.dest_id, substr(d.start_date, 1, 7) AS month, d.dep_id,
         COUNT(b.booking_id) AS active, COALESCE(SUM(b.travellers), 0) AS people
  FROM departures d
  LEFT JOIN bookings b ON b.dep_id = d.dep_id AND b.cancelled_on IS NULL
  GROUP BY d.dep_id
)
SELECT x.name AS destination, m.month,
       COUNT(t.dep_id) AS departures,
       COALESCE(SUM(t.people), 0) AS travellers,
       COALESCE(SUM(t.active = 0), 0) AS empty_departures
FROM destinations x
CROSS JOIN report_months m
LEFT JOIN per_tour t ON t.dest_id = x.dest_id AND t.month = m.month
GROUP BY x.dest_id, x.name, m.month
ORDER BY x.name, m.month;
