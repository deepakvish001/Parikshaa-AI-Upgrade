WITH placed AS (
  SELECT cinema, show_id, film, tickets,
         RANK() OVER (PARTITION BY cinema ORDER BY tickets DESC) AS place
  FROM shows
  WHERE tickets IS NOT NULL
)
SELECT p.cinema, p.place, p.show_id, p.film, p.tickets
FROM placed AS p
WHERE p.tickets >= (
  SELECT s.tickets FROM shows AS s
  WHERE s.cinema = p.cinema AND s.tickets IS NOT NULL
  ORDER BY s.tickets DESC LIMIT 1 OFFSET 2
)
ORDER BY p.cinema, p.place, p.show_id;
