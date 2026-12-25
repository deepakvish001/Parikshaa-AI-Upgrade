SELECT 'agency_only' AS source, booking_ref, seat
FROM (SELECT booking_ref, seat FROM agency_list
      EXCEPT
      SELECT booking_ref, seat FROM airline_list)
UNION ALL
SELECT 'airline_only', booking_ref, seat
FROM (SELECT booking_ref, seat FROM airline_list
      EXCEPT
      SELECT booking_ref, seat FROM agency_list)
ORDER BY booking_ref, seat, source;
