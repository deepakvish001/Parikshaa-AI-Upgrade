WITH RECURSIVE split(show_id, seat, rest) AS (
  SELECT show_id, '', seats || ','
  FROM bookings
  WHERE seats <> ''
  UNION ALL
  SELECT show_id,
         substr(rest, 1, instr(rest, ',') - 1),
         substr(rest, instr(rest, ',') + 1)
  FROM split
  WHERE rest <> ''
),
sold AS (
  SELECT show_id, COUNT(*) AS n
  FROM split
  WHERE seat <> ''
  GROUP BY show_id
)
SELECT s.show_id, s.film,
       COALESCE(sold.n, 0) AS seats_sold,
       s.capacity - COALESCE(sold.n, 0) AS seats_left
FROM shows AS s
LEFT JOIN sold ON sold.show_id = s.show_id
ORDER BY seats_left, s.show_id;
