SELECT s.cinema,
       1 + (SELECT COUNT(*) FROM shows AS a WHERE a.cinema = s.cinema AND a.tickets > s.tickets) AS place,
       s.show_id, s.film, s.tickets
FROM shows AS s
WHERE s.tickets IS NOT NULL
  AND (SELECT COUNT(*) FROM shows AS a WHERE a.cinema = s.cinema AND a.tickets > s.tickets) < 3
ORDER BY s.cinema, place, s.show_id;
