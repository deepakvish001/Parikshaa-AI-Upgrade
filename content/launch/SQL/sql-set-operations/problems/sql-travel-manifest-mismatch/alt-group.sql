SELECT CASE WHEN MIN(side) = 'a' THEN 'agency_only' ELSE 'airline_only' END AS source,
       booking_ref, seat
FROM (SELECT 'a' AS side, booking_ref, seat FROM agency_list
      UNION ALL
      SELECT 'b', booking_ref, seat FROM airline_list)
GROUP BY booking_ref, seat
HAVING MIN(side) = MAX(side)
ORDER BY booking_ref, seat, source;
